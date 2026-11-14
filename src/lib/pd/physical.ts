import type { Expr, Module, Stmt } from "../verilog/ast.ts";
import { VerilogError } from "../verilog/ast.ts";
import { parseVerilog } from "../verilog/parser.ts";
import { lowerSystemVerilog } from "../sv/lower.ts";

/** Educational RTL-to-GDS. Not Yosys, OpenROAD, or a foundry PDK. */

export type GateKind = "INV" | "AND2" | "OR2" | "XOR2" | "MUX2" | "DFF" | "BUF" | "MACRO";

export type PdGate = {
  id: string;
  kind: GateKind;
  a: string;
  b: string;
  c: string;
  y: string;
  col: number;
  row: number;
};

export type PdRoute = { net: string; points: { x: number; y: number }[]; ok: boolean };

export type SlackRow = { pin: string; arrival: number; required: number; slack: number; hold: number };

export type Poly = { layer: number; x: number; y: number; w: number; h: number };

export type Physical = {
  ok: boolean;
  note: string;
  top: string;
  gates: PdGate[];
  unmapped: string[];
  routes: PdRoute[];
  slacks: SlackRow[];
  wns: number;
  holdWns: number;
  period: number;
  gridW: number;
  gridH: number;
  netlist: string;
  defPlaced: string;
  defRouted: string;
  timing: string;
  gds: Uint8Array;
  polys: Poly[];
};

export const ADDER_RTL = `module adder4(input [3:0] a, input [3:0] b, output [3:0] y);
  assign y = a + b;
endmodule
`;

const PERIOD = 20;
const IN_DELAY = 2;
const OUT_DELAY = 2;
const SETUP = 1;
const HOLD = 0.2;
const BUDGET = 32;
const DELAY: Record<GateKind, number> = { INV: 0.4, BUF: 0.3, AND2: 0.5, OR2: 0.5, XOR2: 0.8, MUX2: 0.9, DFF: 0.6, MACRO: 1.2 };

function empty(note: string, top = "dut"): Physical {
  const gds = writeGds(top, []);
  return {
    ok: false,
    note,
    top,
    gates: [],
    unmapped: [],
    routes: [],
    slacks: [],
    wns: 0,
    holdWns: 0,
    period: PERIOD,
    gridW: 0,
    gridH: 0,
    netlist: "",
    defPlaced: "",
    defRouted: "",
    timing: note,
    gds,
    polys: [],
  };
}

function widthOf(msb: Expr | undefined, lsb: Expr | undefined): number {
  if (!msb || !lsb || msb.kind !== "num" || lsb.kind !== "num") return 1;
  return Math.abs(Number(msb.value - lsb.value)) + 1;
}

function constBit(name: string): boolean {
  return name === "1'b0" || name === "1'b1";
}

class Map {
  gates: PdGate[] = [];
  unmapped: string[] = [];
  widths = new globalThis.Map<string, number>();
  stopped = false;

  width(name: string): number {
    return this.widths.get(name) ?? 1;
  }

  gate(kind: GateKind, a: string, b = "", c = ""): string | null {
    if (this.gates.length >= BUDGET) {
      this.stopped = true;
      return null;
    }
    const y = `n${this.gates.length}`;
    this.gates.push({ id: `g${this.gates.length}`, kind, a, b, c, y, col: 0, row: 0 });
    return y;
  }

  bitsOfId(name: string, w: number): string[] {
    if (w <= 1) return [name];
    return Array.from({ length: w }, (_, i) => `${name}[${i}]`);
  }

  numBits(value: bigint, w: number): string[] {
    return Array.from({ length: w }, (_, i) => ((value >> BigInt(i)) & 1n) === 1n ? "1'b1" : "1'b0");
  }

  one(e: Expr): string | null {
    const bits = this.bits(e, 1);
    return bits ? bits[0]! : null;
  }

  bits(e: Expr, w: number): string[] | null {
    if (this.stopped) return null;
    if (e.kind === "id") return this.bitsOfId(e.name, Math.max(w, 1));
    if (e.kind === "num") return this.numBits(e.value, w);
    if (e.kind === "unary" && (e.op === "~" || e.op === "!")) {
      const inner = this.bits(e.expr, e.op === "!" ? 1 : w);
      if (!inner) return null;
      const out: string[] = [];
      for (const bit of inner) {
        const y = bit === "1'b0" ? "1'b1" : bit === "1'b1" ? "1'b0" : this.gate("INV", bit);
        if (!y) return null;
        out.push(y);
      }
      return out;
    }
    if (e.kind === "bin" && (e.op === "&" || e.op === "&&" || e.op === "|" || e.op === "||" || e.op === "^")) {
      const kind: GateKind = e.op === "&" || e.op === "&&" ? "AND2" : e.op === "^" ? "XOR2" : "OR2";
      const ww = e.op === "&&" || e.op === "||" ? 1 : w;
      const l = this.bits(e.left, ww);
      const r = this.bits(e.right, ww);
      if (!l || !r) return null;
      const out: string[] = [];
      for (let i = 0; i < ww; i++) {
        const y = this.gate(kind, l[i] ?? "1'b0", r[i] ?? "1'b0");
        if (!y) return null;
        out.push(y);
      }
      return out;
    }
    if (e.kind === "bin" && e.op === "+") {
      const l = this.bits(e.left, w);
      const r = this.bits(e.right, w);
      if (!l || !r) return null;
      const sums: string[] = [];
      let cin = "1'b0";
      for (let i = 0; i < w; i++) {
        const axb = this.gate("XOR2", l[i]!, r[i]!);
        if (!axb) return null;
        const sum = cin === "1'b0" ? axb : this.gate("XOR2", axb, cin);
        if (!sum) return null;
        const ab = this.gate("AND2", l[i]!, r[i]!);
        if (!ab) return null;
        let cout = ab;
        if (cin !== "1'b0") {
          const ac = this.gate("AND2", axb, cin);
          if (!ac) return null;
          const or = this.gate("OR2", ab, ac);
          if (!or) return null;
          cout = or;
        }
        sums.push(sum);
        cin = cout;
      }
      return sums;
    }
    if (e.kind === "ternary") {
      const s = this.one(e.cond);
      const a = this.bits(e.a, w);
      const b = this.bits(e.b, w);
      if (!s || !a || !b) return null;
      const out: string[] = [];
      for (let i = 0; i < w; i++) {
        const y = this.gate("MUX2", a[i]!, b[i]!, s);
        if (!y) return null;
        out.push(y);
      }
      return out;
    }
    return null;
  }

  drive(name: string, expr: Expr, line: number) {
    const w = Math.min(this.width(name), 4);
    const bits = this.bits(expr, w);
    if (!bits) {
      const ids: string[] = [];
      collectIds(expr, ids);
      if (!stamp(this, "MACRO", name, ids.filter((id) => id !== name))) {
        this.unmapped.push(`line ${line}: ${name} did not lower`);
      }
      return;
    }
    const ports = this.bitsOfId(name, w);
    for (let i = 0; i < ports.length; i++) {
      const src = bits[i];
      if (!src || src === ports[i]) continue;
      if (constBit(src)) {
        const y = this.gate("BUF", src);
        if (!y) return;
        this.gates[this.gates.length - 1]!.y = ports[i]!;
        continue;
      }
      this.gates.forEach((g) => {
        if (g.y === src) g.y = ports[i]!;
      });
    }
  }
}

function onlyStmt(stmt: Stmt): Stmt {
  if (stmt.kind === "block" && stmt.stmts.length === 1) return onlyStmt(stmt.stmts[0]!);
  return stmt;
}

function assignOf(stmt: Stmt): { name: string; rhs: Expr } | null {
  if ((stmt.kind === "nba" || stmt.kind === "blocking") && stmt.lhs.kind === "id") {
    return { name: stmt.lhs.name, rhs: stmt.rhs };
  }
  if (stmt.kind === "block" && stmt.stmts.length === 1) return assignOf(stmt.stmts[0]!);
  return null;
}

function wrapFlops(sink: Map, before: number, port: string, clk: string) {
  const end = sink.gates.length;
  for (let i = before; i < end; i++) {
    const g = sink.gates[i]!;
    if (g.y !== port && !g.y.startsWith(`${port}[`)) continue;
    const q = g.y;
    const d = `nd${i}`;
    g.y = d;
    const flop = sink.gate("DFF", d, "", clk);
    if (flop) sink.gates[sink.gates.length - 1]!.y = q;
  }
}

function collectIds(e: Expr, out: string[]) {
  if (e.kind === "id") out.push(e.name);
  else if (e.kind === "unary") collectIds(e.expr, out);
  else if (e.kind === "bin") {
    collectIds(e.left, out);
    collectIds(e.right, out);
  } else if (e.kind === "ternary") {
    collectIds(e.cond, out);
    collectIds(e.a, out);
    collectIds(e.b, out);
  } else if (e.kind === "index") {
    collectIds(e.base, out);
    collectIds(e.index, out);
  } else if (e.kind === "part") collectIds(e.base, out);
  else if (e.kind === "concat") e.parts.forEach((p) => collectIds(p, out));
  else if (e.kind === "replicate") collectIds(e.expr, out);
}

function assignedNames(stmt: Stmt, out: Set<string>) {
  if ((stmt.kind === "nba" || stmt.kind === "blocking") && stmt.lhs.kind === "id") out.add(stmt.lhs.name);
  else if (stmt.kind === "block") stmt.stmts.forEach((s) => assignedNames(s, out));
  else if (stmt.kind === "if") {
    assignedNames(stmt.then, out);
    if (stmt.else) assignedNames(stmt.else, out);
  } else if (stmt.kind === "case") stmt.items.forEach((it) => assignedNames(it.stmt, out));
}

function stamp(sink: Map, kind: GateKind, yName: string, data: string[], clk = ""): boolean {
  const pins = data.filter((n) => n && n !== clk && n !== yName);
  const y = sink.gate(kind, pins[0] ?? "", pins[1] ?? "", clk || (pins[2] ?? ""));
  if (!y) return false;
  sink.gates[sink.gates.length - 1]!.y = yName;
  return true;
}

function mapModule(mod: Module, sink: Map) {
  for (const p of mod.ports) {
    for (const n of p.names) sink.widths.set(n.name, p.packed ? widthOf(p.packed.msb, p.packed.lsb) : 1);
  }
  for (const item of mod.items) {
    if (item.kind === "netDecl") {
      for (const n of item.names) sink.widths.set(n.name, item.packed ? widthOf(item.packed.msb, item.packed.lsb) : 1);
    }
  }
  for (const item of mod.items) {
    if (item.kind === "assign" && item.lhs.kind === "id") sink.drive(item.lhs.name, item.rhs, item.loc.line);
    else if (item.kind === "assign") sink.unmapped.push(`line ${item.loc.line}: only a plain name can be driven`);
    else if (item.kind === "always") {
      const edge = item.sens.find((s) => s.kind === "posedge" || s.kind === "negedge");
      const clk = edge && edge.expr.kind === "id" ? edge.expr.name : "";
      if (edge && clk) {
        const plain = assignOf(item.body);
        if (plain) {
          const before = sink.gates.length;
          sink.drive(plain.name, plain.rhs, item.loc.line);
          wrapFlops(sink, before, plain.name, clk);
          continue;
        }
        const body = onlyStmt(item.body);
        if (body.kind === "if" && body.else) {
          const t = assignOf(body.then);
          const e = assignOf(body.else);
          if (t && e && t.name === e.name && body.cond.kind === "id") {
            const rhs: Expr = {
              kind: "ternary",
              cond: body.cond,
              a: e.rhs,
              b: t.rhs,
              loc: item.loc,
            };
            const before = sink.gates.length;
            sink.drive(t.name, rhs, item.loc.line);
            wrapFlops(sink, before, t.name, clk);
            continue;
          }
        }
        const names = new Set<string>();
        assignedNames(item.body, names);
        let placed = false;
        for (const n of names) {
          if (stamp(sink, "MACRO", n, [], clk)) placed = true;
        }
        if (!placed) sink.unmapped.push(`line ${item.loc.line}: clocked always did not become a block`);
      } else {
        const plain = assignOf(item.body);
        if (plain) sink.drive(plain.name, plain.rhs, item.loc.line);
        else {
          const names = new Set<string>();
          assignedNames(item.body, names);
          let placed = false;
          for (const n of names) {
            if (stamp(sink, "MACRO", n, [])) placed = true;
          }
          if (!placed) sink.unmapped.push(`line ${item.loc.line}: combinational always did not become a block`);
        }
      }
    } else if (item.kind === "instance") {
      const ids: string[] = [];
      for (const c of item.conns) if (c.expr) collectIds(c.expr, ids);
      if (!stamp(sink, "MACRO", item.instName, ids)) {
        sink.unmapped.push(`line ${item.loc.line}: instance ${item.instName} did not place`);
      }
    }
  }
}

function place(gates: PdGate[]) {
  const level = new globalThis.Map<string, number>();
  const byOut = new globalThis.Map(gates.map((g) => [g.y, g]));
  const rank = (net: string): number => {
    if (!net || constBit(net)) return 0;
    const cached = level.get(net);
    if (cached !== undefined) return cached;
    const g = byOut.get(net);
    if (!g) return 0;
    level.set(net, 0);
    const r = 1 + Math.max(rank(g.a), rank(g.b), g.c && g.c !== "clk" ? rank(g.c) : 0);
    level.set(net, r);
    return r;
  };
  for (const g of gates) rank(g.y);
  const rows = new globalThis.Map<number, PdGate[]>();
  for (const g of gates) {
    const row = level.get(g.y) ?? 1;
    const list = rows.get(row) ?? [];
    list.push(g);
    rows.set(row, list);
  }
  const levels = [...rows.keys()].sort((a, b) => a - b);
  let cursor = 0;
  for (const levelNo of levels) {
    const list = rows.get(levelNo)!;
    list.forEach((g, i) => {
      g.col = i % 6;
      g.row = cursor + Math.floor(i / 6);
    });
    cursor += Math.ceil(list.length / 6);
  }
}

type Pin = { x: number; y: number };

function routeAll(gates: PdGate[]): { routes: PdRoute[]; gridW: number; gridH: number; at: globalThis.Map<string, Pin> } {
  const driven = new Set(gates.map((g) => g.y));
  const inputs: string[] = [];
  for (const g of gates) {
    for (const net of [g.a, g.b, g.c]) {
      if (!net || constBit(net) || net === "clk" || driven.has(net) || inputs.includes(net)) continue;
      inputs.push(net);
    }
  }
  const at = new globalThis.Map<string, Pin>();
  inputs.forEach((name, i) => at.set(name, { x: 4, y: 2 + i * 4 }));
  gates.forEach((g, i) => {
    const x = 10 + (i % 6) * 6;
    const y = 2 + Math.max(inputs.length, 1) * 4 + i * 4;
    at.set(g.y, { x, y });
    g.col = x;
    g.row = y;
  });
  let originW = 16;
  let originH = 8;
  for (const p of at.values()) {
    originW = Math.max(originW, p.x + 6);
    originH = Math.max(originH, p.y + 6);
  }
  const sinks = new globalThis.Map<string, Pin[]>();
  const addSink = (net: string, pin: Pin) => {
    if (!net || constBit(net) || net === "clk") return;
    const list = sinks.get(net) ?? [];
    list.push(pin);
    sinks.set(net, list);
  };
  for (const g of gates) {
    const here = at.get(g.y)!;
    addSink(g.a, here);
    addSink(g.b, here);
    if (g.c !== "clk") addSink(g.c, here);
  }
  const jobs: { net: string; src: Pin | null; dst: Pin }[] = [];
  for (const [net, list] of sinks) {
    const src = at.get(net) ?? null;
    for (const dst of list) jobs.push({ net, src, dst });
  }
  const used = new globalThis.Map<string, string>();
  const edgeKey = (x1: number, y1: number, x2: number, y2: number): string => {
    if (x1 > x2 || (x1 === x2 && y1 > y2)) return edgeKey(x2, y2, x1, y1);
    return `${x1},${y1}|${x2},${y2}`;
  };
  const expand = (points: Pin[]): Pin[] => {
    const out: Pin[] = [];
    const push = (p: Pin) => {
      const last = out[out.length - 1];
      if (last && last.x === p.x && last.y === p.y) return;
      out.push(p);
    };
    if (!points.length) return out;
    push(points[0]!);
    for (let i = 1; i < points.length; i++) {
      let x = out[out.length - 1]!.x;
      let y = out[out.length - 1]!.y;
      const tx = points[i]!.x;
      const ty = points[i]!.y;
      while (x !== tx) {
        x += Math.sign(tx - x);
        push({ x, y });
      }
      while (y !== ty) {
        y += Math.sign(ty - y);
        push({ x, y });
      }
    }
    return out;
  };
  const claim = (net: string, pts: Pin[]): boolean => {
    const keys: string[] = [];
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1]!;
      const b = pts[i]!;
      const k = edgeKey(a.x, a.y, b.x, b.y);
      const owner = used.get(k);
      if ((owner && owner !== net) || keys.includes(k)) return false;
      keys.push(k);
    }
    for (const k of keys) used.set(k, net);
    return true;
  };
  const routes: PdRoute[] = [];
  let gridW = originW;
  let gridH = originH;
  jobs.forEach((job, i) => {
    if (!job.src) {
      routes.push({ net: job.net, points: [], ok: false });
      return;
    }
    let won: Pin[] | null = null;
    const approaches = [
      { x: job.dst.x, y: job.dst.y - 1 },
      { x: job.dst.x, y: job.dst.y + 1 },
      { x: job.dst.x - 1, y: job.dst.y },
      { x: job.dst.x + 1, y: job.dst.y },
    ];
    for (let t = 0; t < approaches.length && !won; t++) {
      const via = approaches[t]!;
      if (via.x < 1 || via.y < 1) continue;
      const lane = originW + 4 + i * 2;
      const pts = expand([job.src, { x: lane, y: job.src.y }, { x: lane, y: via.y }, via, job.dst]);
      if (claim(job.net, pts)) won = pts;
    }
    if (won) {
      for (const p of won) {
        gridW = Math.max(gridW, p.x + 2);
        gridH = Math.max(gridH, p.y + 2);
      }
    }
    routes.push({ net: job.net, points: won ?? [], ok: !!won });
  });
  return { routes, gridW, gridH, at };
}

function sta(gates: PdGate[], routes: PdRoute[], outputs: string[], period: number): SlackRow[] {
  const hop = new globalThis.Map<string, number>();
  for (const r of routes) hop.set(r.net, (hop.get(r.net) ?? 0) + (r.ok ? Math.min(r.points.length, 8) : 4));
  const arrival = new globalThis.Map<string, number>();
  const rows: SlackRow[] = [];
  const arr = (net: string) => {
    if (!net || constBit(net)) return 0;
    return arrival.get(net) ?? IN_DELAY;
  };
  for (const g of gates) {
    const wire = 0.1 * Math.max(hop.get(g.a) ?? 2, g.b ? (hop.get(g.b) ?? 2) : 0, g.c && g.c !== "clk" ? (hop.get(g.c) ?? 2) : 0);
    const seq = g.kind === "DFF" || (g.kind === "MACRO" && !g.a && !g.b);
    if (seq) {
      const data = g.a ? arr(g.a) + wire : IN_DELAY;
      const required = period - SETUP;
      rows.push({ pin: `${g.y}.D`, arrival: round(data), required, slack: round(required - data), hold: round(data - HOLD) });
      arrival.set(g.y, g.kind === "DFF" ? DELAY.DFF : DELAY.MACRO);
    } else {
      const data = Math.max(arr(g.a), arr(g.b), g.c && g.c !== "clk" ? arr(g.c) : 0) + DELAY[g.kind] + wire;
      arrival.set(g.y, data);
      if (outputs.includes(g.y) || outputs.some((o) => g.y === o || g.y.startsWith(`${o}[`))) {
        const required = period - OUT_DELAY;
        rows.push({ pin: g.y, arrival: round(data), required, slack: round(required - data), hold: round(data - HOLD) });
      }
    }
  }
  return rows;
}

function round(n: number): number {
  return Math.round(n * 10) / 10;
}

function netlistOf(top: string, ports: { name: string; dir: string; width: number }[], gates: PdGate[]): string {
  const header = ports
    .map((p) => (p.width > 1 ? `${p.dir} [${p.width - 1}:0] ${p.name}` : `${p.dir} ${p.name}`))
    .join(", ");
  const portNets = new Set<string>();
  for (const p of ports) {
    portNets.add(p.name);
    const bits = Math.min(p.width, 4);
    if (p.width > 1) for (let i = 0; i < bits; i++) portNets.add(`${p.name}[${i}]`);
  }
  const wires = new Set<string>();
  for (const g of gates) {
    for (const net of [g.a, g.b, g.c, g.y]) {
      if (!net || constBit(net) || portNets.has(net)) continue;
      wires.add(net);
    }
  }
  const lines = gates.map((g) => {
    if (g.kind === "INV") return `  INV ${g.id} (.A(${g.a}), .Y(${g.y}));`;
    if (g.kind === "BUF") return `  BUF ${g.id} (.A(${g.a}), .Y(${g.y}));`;
    if (g.kind === "DFF") return `  DFF ${g.id} (.D(${g.a}), .CLK(${g.c}), .Q(${g.y}));`;
    if (g.kind === "MUX2") return `  MUX2 ${g.id} (.A(${g.a}), .B(${g.b}), .S(${g.c}), .Y(${g.y}));`;
    if (g.kind === "MACRO") {
      const pins = [g.a && `.A(${g.a})`, g.b && `.B(${g.b})`, g.c && `.C(${g.c})`, `.Y(${g.y})`].filter(Boolean);
      return `  MACRO ${g.id} (${pins.join(", ")});`;
    }
    return `  ${g.kind} ${g.id} (.A(${g.a}), .B(${g.b}), .Y(${g.y}));`;
  });
  return [`module ${top}_gates (${header});`, wires.size ? `  wire ${[...wires].join(", ")};` : "", ...lines, "endmodule", ""].filter(Boolean).join("\n");
}

function defOf(top: string, gates: PdGate[], routes: PdRoute[], gridW: number, gridH: number, routed: boolean): string {
  const comps = gates.map((g) => `- ${g.id} ${g.kind} + PLACED ( ${g.col * 10} ${g.row * 10} ) N ;`).join("\n");
  const nets = routes
    .map((r) => {
      const path = r.points.map((p) => `( ${p.x * 10} ${p.y * 10} )`).join(" ");
      return `- ${r.net} ${r.ok && routed ? `ROUTED METAL1 ${path}` : "UNROUTED"} ;`;
    })
    .join("\n");
  return [
    "VERSION 5.8 ;",
    `DESIGN ${top} ;`,
    "UNITS DISTANCE MICRONS 100 ;",
    `DIEAREA ( 0 0 ) ( ${gridW * 10} ${gridH * 10} ) ;`,
    `COMPONENTS ${gates.length} ;`,
    comps,
    "END COMPONENTS",
    `NETS ${routes.length} ;`,
    nets,
    "END NETS",
    "END DESIGN",
    "",
  ].join("\n");
}

function polysOf(gates: PdGate[], routes: PdRoute[]): Poly[] {
  const polys: Poly[] = gates.map((g) => ({ layer: 1, x: g.col * 10, y: g.row * 10, w: 8, h: 8 }));
  for (const r of routes) {
    for (let i = 1; i < r.points.length; i++) {
      const a = r.points[i - 1]!;
      const b = r.points[i]!;
      const horizontal = a.y === b.y;
      const x = Math.min(a.x, b.x) * 10;
      const y = Math.min(a.y, b.y) * 10;
      polys.push(horizontal ? { layer: 2, x, y, w: Math.abs(b.x - a.x) * 10 || 2, h: 2 } : { layer: 3, x, y, w: 2, h: Math.abs(b.y - a.y) * 10 || 2 });
    }
  }
  return polys;
}

function writeGds(top: string, polys: Poly[]): Uint8Array {
  const chunks: Uint8Array[] = [];
  const push = (type: number, dtype: number, data: Uint8Array) => {
    const len = 4 + data.length + ((4 + data.length) % 2);
    const rec = new Uint8Array(len);
    const view = new DataView(rec.buffer);
    view.setUint16(0, len, false);
    rec[2] = type;
    rec[3] = dtype;
    rec.set(data, 4);
    chunks.push(rec);
  };
  const i16 = (n: number) => {
    const d = new Uint8Array(2);
    new DataView(d.buffer).setInt16(0, n, false);
    return d;
  };
  const i32 = (n: number) => {
    const d = new Uint8Array(4);
    new DataView(d.buffer).setInt32(0, n, false);
    return d;
  };
  const ascii = (s: string) => {
    const even = s.length % 2 === 0 ? s : `${s}\0`;
    return new Uint8Array([...even].map((ch) => ch.charCodeAt(0)));
  };
  const times = () => {
    const d = new Uint8Array(24);
    const view = new DataView(d.buffer);
    const now = [2026, 10, 24, 12, 0, 0, 2026, 10, 24, 12, 0, 0];
    now.forEach((n, i) => view.setUint16(i * 2, n, false));
    return d;
  };
  push(0x00, 0x02, i16(600));
  push(0x01, 0x02, times());
  push(0x02, 0x06, ascii("wafer"));
  push(0x03, 0x05, concat([gdsReal(1e-3), gdsReal(1e-9)]));
  push(0x05, 0x02, times());
  push(0x06, 0x06, ascii(top.slice(0, 32)));
  for (const p of polys) {
    push(0x08, 0x00, new Uint8Array());
    push(0x0d, 0x02, i16(p.layer));
    push(0x0e, 0x02, i16(0));
    const xy = concat([i32(p.x), i32(p.y), i32(p.x + p.w), i32(p.y), i32(p.x + p.w), i32(p.y + p.h), i32(p.x), i32(p.y + p.h), i32(p.x), i32(p.y)]);
    push(0x10, 0x03, xy);
    push(0x11, 0x00, new Uint8Array());
  }
  push(0x07, 0x00, new Uint8Array());
  push(0x04, 0x00, new Uint8Array());
  return concat(chunks);
}

function concat(parts: Uint8Array[]): Uint8Array {
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let o = 0;
  for (const p of parts) {
    out.set(p, o);
    o += p.length;
  }
  return out;
}

function gdsReal(value: number): Uint8Array {
  const out = new Uint8Array(8);
  if (value === 0) return out;
  const sign = value < 0 ? 1 : 0;
  let x = Math.abs(value);
  let exp = 0;
  while (x >= 1) {
    x /= 16;
    exp++;
  }
  while (x !== 0 && x < 1 / 16) {
    x *= 16;
    exp--;
  }
  out[0] = (sign << 7) | ((exp + 64) & 0x7f);
  for (let i = 1; i < 8; i++) {
    x *= 256;
    const byte = Math.floor(x);
    out[i] = byte;
    x -= byte;
  }
  return out;
}

function timingText(rows: SlackRow[], period: number): string {
  const wns = rows.length ? Math.min(...rows.map((r) => r.slack)) : 0;
  const hold = rows.length ? Math.min(...rows.map((r) => r.hold)) : 0;
  const body = rows.map((r) => `${r.pin.padEnd(16)} arrival ${r.arrival.toFixed(1)}  required ${r.required.toFixed(1)}  slack ${r.slack.toFixed(1)}  hold ${r.hold.toFixed(1)}`).join("\n");
  return [`# Unit-delay STA. Period ${period}. Not PrimeTime.`, `# WNS ${wns.toFixed(1)}   worst hold ${hold.toFixed(1)}`, body, ""].join("\n");
}

export function compilePhysical(src: string, topName?: string, period = PERIOD): Physical {
  let text = src;
  try {
    text = lowerSystemVerilog(src).source;
  } catch {
    text = src;
  }
  let mods: Module[];
  try {
    mods = parseVerilog(text);
  } catch (err) {
    const message = err instanceof Error ? err.message : "parse failed";
    return empty(err instanceof VerilogError ? message : message);
  }
  const mod = mods.find((m) => m.name === topName) ?? mods[0];
  if (!mod) return empty("No module to map.");
  const sink = new Map();
  mapModule(mod, sink);
  if (!sink.gates.length) {
    return {
      ...empty(sink.unmapped[0] ?? `${mod.name} has nothing this mapper can turn into gates.`, mod.name),
      ok: true,
      unmapped: sink.unmapped,
    };
  }
  place(sink.gates);
  const outputs = mod.ports.flatMap((p) => (p.dir === "output" ? p.names.map((n) => n.name) : []));
  const routed = routeAll(sink.gates);
  const slacks = sta(sink.gates, routed.routes, outputs, period);
  const wns = slacks.length ? Math.min(...slacks.map((s) => s.slack)) : period;
  const holdWns = slacks.length ? Math.min(...slacks.map((s) => s.hold)) : period;
  const ports = mod.ports.flatMap((p) =>
    p.names.map((n) => ({ name: n.name, dir: p.dir, width: p.packed ? widthOf(p.packed.msb, p.packed.lsb) : 1 })),
  );
  const polys = polysOf(sink.gates, routed.routes.filter((r) => r.ok));
  const failed = routed.routes.filter((r) => !r.ok).length;
  const note = [
    `${sink.gates.length} gates.`,
    failed ? `${failed} nets did not route.` : "Every net has its own track.",
    sink.stopped ? `Stopped at ${BUDGET} gates.` : "",
    sink.unmapped.length ? `${sink.unmapped.length} blocks stayed in RTL.` : "",
  ]
    .filter(Boolean)
    .join(" ");
  return {
    ok: true,
    note,
    top: mod.name,
    gates: sink.gates,
    unmapped: sink.unmapped,
    routes: routed.routes,
    slacks,
    wns,
    holdWns,
    period,
    gridW: routed.gridW,
    gridH: routed.gridH,
    netlist: netlistOf(mod.name, ports, sink.gates),
    defPlaced: defOf(mod.name, sink.gates, routed.routes, routed.gridW, routed.gridH, false),
    defRouted: defOf(mod.name, sink.gates, routed.routes, routed.gridW, routed.gridH, true),
    timing: timingText(slacks, period),
    gds: writeGds(mod.name, polys),
    polys,
  };
}
