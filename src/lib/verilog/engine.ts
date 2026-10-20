import {
  VerilogError,
  type Expr,
  type Item,
  type LValue,
  type Loc,
  type Module,
  type Sens,
  type Stmt,
} from "./ast.ts";
import { Logic } from "./logic.ts";
import { parseVerilog } from "./parser.ts";
import { lowerSystemVerilog } from "../sv/lower.ts";

export type CompileError = { line: number; col: number; message: string };

export type WaveSample = { t: number; hex: string; bit: 0 | 1 | "x" | "bus" };

export type Wave = {
  name: string;
  width: number;
  samples: WaveSample[];
};

export type NetInfo = {
  name: string;
  width: number;
  isReg: boolean;
  isMem: boolean;
  depth: number;
  dir: "input" | "output" | "inout" | "internal";
};

type Target =
  | { kind: "net"; net: SimNet }
  | { kind: "part"; net: SimNet; msb: number; lsb: number }
  | { kind: "word"; net: SimNet; index: number }
  | { kind: "concat"; parts: Target[] };

class SimNet {
  name: string;
  width: number;
  isReg: boolean;
  isMem: boolean;
  depth: number;
  dir: NetInfo["dir"] = "internal";
  value: Logic;
  prev: Logic;
  words: Logic[] | null = null;
  watchers: SimProc[] = [];
  constructor(name: string, width: number, isReg: boolean, isMem = false, depth = 0) {
    this.name = name;
    this.width = width;
    this.isReg = isReg;
    this.isMem = isMem;
    this.depth = depth;
    this.value = isReg ? Logic.x(width) : Logic.zeros(width);
    this.prev = this.value;
    if (isMem) {
      this.words = Array.from({ length: depth }, () => (isReg ? Logic.x(width) : Logic.zeros(width)));
    }
  }
}

type SimProc = {
  id: number;
  kind: "combo" | "seq" | "initial";
  sens: Sens[];
  body: Stmt;
  scope: Scope;
  dirty: boolean;
};

type Scope = {
  prefix: string;
  locals: Map<string, SimNet>;
  params: Map<string, Logic>;
};

type Nba = { target: Target; value: Logic };

export type Snapshot = {
  time: number;
  cycle: number;
  finished: boolean;
  nets: { name: string; width: number; hex: string; bin: string; dir: NetInfo["dir"]; isMem: boolean }[];
  mems: { name: string; width: number; words: string[] }[];
  waves: Wave[];
  console: string[];
  uart: string;
  errors: string[];
};

export type CompiledDesign = {
  modules: Module[];
  top: string;
  nets: NetInfo[];
  errors: CompileError[];
};

function join(prefix: string, name: string): string {
  return prefix ? `${prefix}.${name}` : name;
}

function locOf(n: { loc?: Loc } | Loc | undefined): Loc {
  if (!n) return { line: 1, col: 1 };
  if ("line" in n && typeof n.line === "number") return n as Loc;
  return (n as { loc?: Loc }).loc ?? { line: 1, col: 1 };
}

export function compileVerilog(src: string, top?: string): CompiledDesign {
  try {
    const modules = parseVerilog(lowerSystemVerilog(src).source);
    const topName = pickTop(modules, top);
    const sim = Simulator.elaborate(modules, topName);
    return {
      modules,
      top: topName,
      nets: sim.netList(),
      errors: [],
    };
  } catch (e) {
    if (e instanceof VerilogError) {
      return {
        modules: [],
        top: top ?? "",
        nets: [],
        errors: [{ line: e.line, col: e.col, message: e.message }],
      };
    }
    return {
      modules: [],
      top: top ?? "",
      nets: [],
      errors: [{ line: 1, col: 1, message: e instanceof Error ? e.message : String(e) }],
    };
  }
}

export function pickTop(modules: Module[], top?: string): string {
  if (top && modules.some((m) => m.name === top)) return top;
  const instanced = new Set<string>();
  for (const m of modules) {
    for (const it of m.items) if (it.kind === "instance") instanced.add(it.modName);
  }
  const roots = modules.filter((m) => !instanced.has(m.name));
  if (roots.length) {
    const tb = roots.find((m) => m.name === "tb" || m.name.startsWith("tb_"));
    return (tb ?? roots[roots.length - 1]!).name;
  }
  return modules[modules.length - 1]!.name;
}

export class Simulator {
  time = 0;
  cycle = 0;
  finished = false;
  private nets = new Map<string, SimNet>();
  private procs: SimProc[] = [];
  private scopes = new Map<string, Scope>();
  private topScope: Scope;
  private modules: Map<string, Module>;
  private nba: Nba[] = [];
  private procId = 0;
  console: string[] = [];
  uart = "";
  private uartSeen = 0;
  private uartNet: SimNet | null = null;
  private uartStb: SimNet | null = null;
  private probes = new Set<string>();
  waves = new Map<string, Wave>();
  private errors: string[] = [];
  private clkName: string | null = null;
  private rstName: string | null = null;
  topName: string;
  private comboGuard = 0;

  private constructor(modules: Map<string, Module>, topName: string, topScope: Scope) {
    this.modules = modules;
    this.topName = topName;
    this.topScope = topScope;
  }

  static fromSource(src: string, top?: string): Simulator {
    const modules = parseVerilog(lowerSystemVerilog(src).source);
    const topName = pickTop(modules, top);
    return Simulator.elaborate(modules, topName);
  }

  static elaborate(mods: Module[], topName: string): Simulator {
    const map = new Map(mods.map((m) => [m.name, m]));
    const top = map.get(topName);
    if (!top) throw new VerilogError(`unknown top module '${topName}'`, { line: 1, col: 1 });
    const topScope: Scope = { prefix: "", locals: new Map(), params: new Map() };
    const sim = new Simulator(map, topName, topScope);
    sim.elabModule(top, topScope, null, null);
    sim.clkName = sim.findNet("clk")?.name ?? null;
    sim.rstName =
      sim.findNet("rst")?.name ??
      sim.findNet("reset")?.name ??
      sim.findNet("rst_n")?.name ??
      sim.findNet("rst_n_async")?.name ??
      sim.findNet("rstn")?.name ??
      null;
    sim.uartNet = sim.findNet("uart_char") ?? sim.findNet("uart_data") ?? null;
    sim.uartStb = sim.findNet("uart_stb") ?? sim.findNet("uart_fire") ?? sim.findNet("uart_we") ?? null;
    sim.runInitials();
    sim.settle();
    sim.captureWaves(true);
    return sim;
  }

  netList(): NetInfo[] {
    return [...this.nets.values()].map((n) => ({
      name: n.name,
      width: n.width,
      isReg: n.isReg,
      isMem: n.isMem,
      depth: n.depth,
      dir: n.dir,
    }));
  }

  listNets(): SimNet[] {
    return [...this.nets.values()];
  }

  setProbes(names: string[]): void {
    this.probes = new Set(names);
    for (const name of names) {
      if (!this.waves.has(name)) {
        const net = this.findNet(name);
        this.waves.set(name, { name, width: net?.width ?? 1, samples: [] });
      }
    }
    this.captureWaves(true);
  }

  poke(name: string, value: number | bigint | Logic): void {
    const net = this.findNet(name);
    if (!net) throw new VerilogError(`unknown net '${name}'`, { line: 1, col: 1 });
    const v = value instanceof Logic ? value.resize(net.width) : Logic.fromBigInt(net.width, BigInt(value));
    this.writeNet(net, v);
    this.settle();
  }

  peek(name: string): Logic | null {
    return this.findNet(name)?.value ?? null;
  }

  peekHex(name: string): string | null {
    const n = this.findNet(name);
    return n ? n.value.toHex() : null;
  }

  resetHarness(): void {
    this.time = 0;
    this.cycle = 0;
    this.finished = false;
    this.console = [];
    this.uart = "";
    this.uartSeen = 0;
    this.errors = [];
    this.waves.clear();
    for (const n of this.nets.values()) {
      if (n.isMem && n.words) {
        n.words = n.words.map(() => (n.isReg ? Logic.x(n.width) : Logic.zeros(n.width)));
      } else {
        n.value = n.isReg ? Logic.x(n.width) : Logic.zeros(n.width);
      }
      n.prev = n.value;
    }
    for (const p of this.procs) {
      if (p.kind === "combo") p.dirty = true;
    }
    this.runInitials();
    this.settle();
    if (this.rstName) {
      const rst = this.findNet(this.rstName)!;
      const activeLow = /_n/.test(this.rstName);
      this.writeNet(rst, Logic.fromInt(rst.width, activeLow ? 0 : 1));
    }
    this.settle();
    this.captureWaves(true);
  }

  /** Drive clk through one period (neg then posedge) and sample. */
  stepCycle(): void {
    if (this.finished) return;
    if (!this.clkName) {
      this.settle();
      this.time += 10;
      this.cycle++;
      this.captureWaves(false);
      this.harvestUart();
      return;
    }
    const clk = this.findNet(this.clkName)!;
    this.writeNet(clk, Logic.zeros(clk.width));
    this.settle();
    this.time += 5;
    this.writeNet(clk, Logic.ones(clk.width));
    this.settle();
    this.runSeqEdges();
    this.applyNba();
    this.settle();
    this.time += 5;
    this.cycle++;
    if (this.rstName && this.cycle === 2) {
      const rst = this.findNet(this.rstName)!;
      const activeLow = /_n/.test(this.rstName);
      this.writeNet(rst, Logic.fromInt(rst.width, activeLow ? 1 : 0));
      this.settle();
    }
    this.captureWaves(false);
    this.harvestUart();
  }

  runCycles(n: number): void {
    const cap = Math.max(0, n | 0);
    for (let i = 0; i < cap && !this.finished; i++) this.stepCycle();
  }

  snapshot(): Snapshot {
    const nets = [...this.nets.values()]
      .filter((n) => !n.isMem)
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((n) => ({
        name: n.name,
        width: n.width,
        hex: n.value.toHex(),
        bin: n.value.toBin(),
        dir: n.dir,
        isMem: false,
      }));
    const mems = [...this.nets.values()]
      .filter((n) => n.isMem && n.words)
      .map((n) => ({
        name: n.name,
        width: n.width,
        words: n.words!.map((w) => w.toHex()),
      }));
    return {
      time: this.time,
      cycle: this.cycle,
      finished: this.finished,
      nets,
      mems,
      waves: [...this.waves.values()],
      console: this.console.slice(),
      uart: this.uart,
      errors: this.errors.slice(),
    };
  }

  // --- elaboration ---

  private elabModule(
    mod: Module,
    scope: Scope,
    parent: Scope | null,
    parentPorts: Map<string, { dir: SimNet["dir"]; net: SimNet | null; expr: Expr | null }> | null,
  ): void {
    this.scopes.set(scope.prefix, scope);
    for (const p of mod.params) {
      scope.params.set(p.name, this.evalExpr(p.value, scope));
    }

    const declare = (name: string, width: number, isReg: boolean, isMem: boolean, depth: number, dir: SimNet["dir"]) => {
      const full = join(scope.prefix, name);
      const net = new SimNet(full, width, isReg, isMem, depth);
      net.dir = dir;
      this.nets.set(full, net);
      if (!this.nets.has(name)) this.nets.set(name, net);
      scope.locals.set(name, net);
      return net;
    };

    const portDir = new Map<string, { dir: SimNet["dir"]; packed: { msb: number; lsb: number } | null; netType: "wire" | "reg" | null }>();
    for (const p of mod.ports) {
      const packed = p.packed ? this.range(p.packed, scope) : null;
      for (const n of p.names) {
        portDir.set(n.name, { dir: p.dir, packed, netType: p.netType });
      }
    }

    const applyDecl = (
      name: string,
      packed: { msb: number; lsb: number } | null,
      unpacked: { msb: number; lsb: number } | null,
      netType: "wire" | "reg" | "integer",
      dir: SimNet["dir"],
      loc: Loc,
    ) => {
      if (scope.locals.has(name)) {
        const existing = scope.locals.get(name)!;
        if (dir !== "internal") existing.dir = dir;
        if (netType === "reg") existing.isReg = true;
        return;
      }
      const width = netType === "integer" ? 32 : packed ? packed.msb - packed.lsb + 1 : 1;
      const isMem = !!unpacked;
      const depth = unpacked ? Math.abs(unpacked.msb - unpacked.lsb) + 1 : 0;
      declare(name, Math.max(1, width), netType === "reg" || netType === "integer", isMem, depth, dir);
      void loc;
    };

    for (const p of mod.ports) {
      const packed = p.packed ? this.range(p.packed, scope) : null;
      const nt = p.netType ?? (p.dir === "input" ? "wire" : "wire");
      for (const n of p.names) {
        const up = n.unpacked ? this.range(n.unpacked, scope) : null;
        applyDecl(n.name, packed, up, nt === "reg" ? "reg" : "wire", p.dir, n.loc);
      }
    }

    for (const it of mod.items) {
      if (it.kind === "portDecl") {
        const p = it.port;
        const packed = p.packed ? this.range(p.packed, scope) : null;
        const nt = p.netType ?? "wire";
        for (const n of p.names) {
          const up = n.unpacked ? this.range(n.unpacked, scope) : null;
          applyDecl(n.name, packed, up, nt === "reg" ? "reg" : "wire", p.dir, n.loc);
          const rec = portDir.get(n.name);
          if (rec) rec.dir = p.dir;
        }
      } else if (it.kind === "netDecl") {
        const packed = it.netType === "integer" ? null : it.packed ? this.range(it.packed, scope) : null;
        for (const n of it.names) {
          const up = n.unpacked ? this.range(n.unpacked, scope) : null;
          const info = portDir.get(n.name);
          applyDecl(n.name, packed, up, it.netType, info?.dir ?? "internal", n.loc);
        }
      } else if (it.kind === "param") {
        scope.params.set(it.param.name, this.evalExpr(it.param.value, scope));
      }
    }

    if (parentPorts && parent) {
      for (const [pname, conn] of parentPorts) {
        const childNet = scope.locals.get(pname);
        if (!childNet || !conn.expr) continue;
        if (conn.dir === "input" || conn.dir === "inout") {
          this.addAssign(this.exprToLValueId(childNet.name, itLoc()), conn.expr, parent);
        }
      }
    }

    for (const it of mod.items) {
      if (it.kind === "assign") {
        this.addAssign(it.lhs, it.rhs, scope);
      } else if (it.kind === "always") {
        const seq = it.sens.some((s) => s.kind === "posedge" || s.kind === "negedge");
        const proc: SimProc = {
          id: this.procId++,
          kind: seq ? "seq" : "combo",
          sens: it.sens,
          body: it.body,
          scope,
          dirty: !seq,
        };
        this.procs.push(proc);
        this.bindWatchers(proc);
      } else if (it.kind === "netDecl") {
        for (const n of it.names) {
          if (!n.init) continue;
          this.addAssign({ kind: "id", name: n.name, loc: n.loc }, n.init, scope);
        }
      } else if (it.kind === "initial") {
        this.procs.push({
          id: this.procId++,
          kind: "initial",
          sens: [],
          body: it.body,
          scope,
          dirty: false,
        });
      } else if (it.kind === "instance") {
        this.elabInstance(it, scope);
      }
    }

    // named connections for outputs: parent <= child (after child exists)
    if (parentPorts && parent) {
      for (const [pname, conn] of parentPorts) {
        const childNet = scope.locals.get(pname);
        if (!childNet || !conn.expr) continue;
        if (conn.dir === "output" || conn.dir === "inout") {
          const lhs = this.exprToLValue(conn.expr);
          this.addAssign(lhs, { kind: "id", name: childNet.name, loc: itLoc() }, parent);
        }
      }
    }
  }

  private elabInstance(it: Extract<Item, { kind: "instance" }>, parent: Scope): void {
    const def = this.modules.get(it.modName);
    if (!def) throw new VerilogError(`unknown module '${it.modName}'`, it.loc);
    const prefix = join(parent.prefix, it.instName);
    const child: Scope = { prefix, locals: new Map(), params: new Map() };
    for (const [k, v] of parent.params) child.params.set(k, v);
    it.params.forEach((p, i) => {
      const name = p.name ?? def.params[i]?.name;
      if (name) child.params.set(name, this.evalExpr(p.value, parent));
    });

    const conns = new Map<string, { dir: SimNet["dir"]; net: SimNet | null; expr: Expr | null }>();
    const portNames: string[] = [];
    for (const p of def.ports) for (const n of p.names) portNames.push(n.name);

    for (const c of it.conns) {
      if (c.kind === "named") {
        const pd = def.ports.find((p) => p.names.some((n) => n.name === c.port));
        conns.set(c.port, { dir: pd?.dir ?? "internal", net: null, expr: c.expr });
      }
    }
    let pi = 0;
    for (const c of it.conns) {
      if (c.kind === "positional") {
        const pname = portNames[pi++];
        if (!pname) continue;
        const pd = def.ports.find((p) => p.names.some((n) => n.name === pname));
        conns.set(pname, { dir: pd?.dir ?? "internal", net: null, expr: c.expr });
      }
    }

    this.elabModule(def, child, parent, conns);
  }

  private addAssign(lhs: LValue, rhs: Expr, scope: Scope): void {
    const body: Stmt = { kind: "blocking", lhs, rhs, loc: locOf(lhs) };
    const proc: SimProc = {
      id: this.procId++,
      kind: "combo",
      sens: [{ kind: "star" }],
      body,
      scope,
      dirty: true,
    };
    this.procs.push(proc);
    this.bindWatchers(proc);
  }

  private bindWatchers(proc: SimProc): void {
    const names = new Set<string>();
    if (proc.kind === "seq") {
      for (const s of proc.sens) {
        if (s.kind === "posedge" || s.kind === "negedge" || s.kind === "level") {
          this.collectIds(s.expr, names);
        }
      }
    } else {
      this.collectStmtReads(proc.body, names);
      for (const s of proc.sens) {
        if (s.kind !== "star" && s.kind !== "posedge" && s.kind !== "negedge") this.collectIds(s.expr, names);
        if (s.kind === "posedge" || s.kind === "negedge") this.collectIds(s.expr, names);
      }
    }
    for (const name of names) {
      const net = this.resolve(name, proc.scope);
      if (net && !net.watchers.includes(proc)) net.watchers.push(proc);
    }
  }

  private exprToLValueId(name: string, loc: Loc): LValue {
    return { kind: "id", name, loc };
  }

  private exprToLValue(expr: Expr): LValue {
    if (expr.kind === "id") return { kind: "id", name: expr.name, loc: expr.loc };
    if (expr.kind === "index") return { kind: "index", base: this.exprToLValue(expr.base), index: expr.index, loc: expr.loc };
    if (expr.kind === "part") return { kind: "part", base: this.exprToLValue(expr.base), msb: expr.msb, lsb: expr.lsb, loc: expr.loc };
    if (expr.kind === "concat") {
      return { kind: "concat", parts: expr.parts.map((p) => this.exprToLValue(p)), loc: expr.loc };
    }
    throw new VerilogError("connection is not an lvalue", locOf(expr));
  }

  private range(r: { msb: Expr; lsb: Expr }, scope: Scope): { msb: number; lsb: number } {
    const msb = this.constInt(r.msb, scope);
    const lsb = this.constInt(r.lsb, scope);
    return { msb, lsb };
  }

  private constInt(expr: Expr, scope: Scope): number {
    const v = this.evalExpr(expr, scope).toInt();
    if (v === null) throw new VerilogError("range is not constant", locOf(expr));
    return v;
  }

  // --- simulation ---

  private runInitials(): void {
    for (const p of this.procs) {
      if (p.kind === "initial") this.execStmt(p.body, p.scope, p);
    }
  }

  private settle(): void {
    this.comboGuard = 0;
    let dirty = true;
    while (dirty) {
      if (++this.comboGuard > 8000) {
        this.errors.push("combinational loop detected (Icarus-style settle aborted)");
        break;
      }
      dirty = false;
      for (const p of this.procs) {
        if (p.kind !== "combo" || !p.dirty) continue;
        p.dirty = false;
        this.execStmt(p.body, p.scope, p);
        if (this.nba.length) this.applyNba();
        dirty = true;
      }
    }
  }

  private runSeqEdges(): void {
    for (const p of this.procs) {
      if (p.kind !== "seq") continue;
      if (this.sensFired(p)) this.execStmt(p.body, p.scope, p);
    }
  }

  private sensFired(p: SimProc): boolean {
    for (const s of p.sens) {
      if (s.kind === "star") return true;
      if (s.kind === "posedge") {
        const v = this.evalExpr(s.expr, p.scope);
        const net = this.sensNet(s.expr, p.scope);
        const prev = net?.prev ?? Logic.zeros(1);
        if (prev.bit(0) !== 1 && v.bit(0) === 1) return true;
      } else if (s.kind === "negedge") {
        const v = this.evalExpr(s.expr, p.scope);
        const net = this.sensNet(s.expr, p.scope);
        const prev = net?.prev ?? Logic.ones(1);
        if (prev.bit(0) !== 0 && v.bit(0) === 0) return true;
      } else if (s.kind === "level") {
        const net = this.sensNet(s.expr, p.scope);
        if (net && !net.prev.equalsBits(net.value)) return true;
      }
    }
    return false;
  }

  private sensNet(expr: Expr, scope: Scope): SimNet | null {
    if (expr.kind === "id") return this.resolve(expr.name, scope);
    return null;
  }

  private applyNba(): void {
    const q = this.nba;
    this.nba = [];
    // last write wins per target key
    const last = new Map<string, Nba>();
    for (const item of q) last.set(this.targetKey(item.target), item);
    for (const item of last.values()) this.writeTarget(item.target, item.value);
  }

  private targetKey(t: Target): string {
    if (t.kind === "net") return t.net.name;
    if (t.kind === "part") return `${t.net.name}[${t.msb}:${t.lsb}]`;
    if (t.kind === "word") return `${t.net.name}#${t.index}`;
    return t.parts.map((p) => this.targetKey(p)).join(",");
  }

  private execStmt(stmt: Stmt, scope: Scope, proc: SimProc): void {
    switch (stmt.kind) {
      case "block":
        for (const s of stmt.stmts) this.execStmt(s, scope, proc);
        return;
      case "empty":
        return;
      case "if": {
        const c = this.evalExpr(stmt.cond, scope);
        if (c.hasX) return;
        if (c.truth().value) this.execStmt(stmt.then, scope, proc);
        else if (stmt.else) this.execStmt(stmt.else, scope, proc);
        return;
      }
      case "case": {
        const sel = this.evalExpr(stmt.expr, scope);
        let hit = false;
        let def: Stmt | null = null;
        for (const it of stmt.items) {
          if (it.values === "default") {
            def = it.stmt;
            continue;
          }
          for (const v of it.values) {
            const ev = this.evalExpr(v, scope);
            if (!sel.hasX && !ev.hasX && sel.resize(Math.max(sel.width, ev.width)).value === ev.resize(Math.max(sel.width, ev.width)).value) {
              this.execStmt(it.stmt, scope, proc);
              hit = true;
              break;
            }
          }
          if (hit) break;
        }
        if (!hit && def) this.execStmt(def, scope, proc);
        return;
      }
      case "for": {
        this.execStmt(stmt.init, scope, proc);
        let guard = 0;
        while (this.evalExpr(stmt.cond, scope).truth().value) {
          if (++guard > 100000) {
            this.errors.push("for-loop iteration limit");
            break;
          }
          this.execStmt(stmt.body, scope, proc);
          this.execStmt(stmt.step, scope, proc);
        }
        return;
      }
      case "forever":
        this.errors.push("forever loops need a delay; ignored in this cycle stepper");
        return;
      case "repeat": {
        const n = this.evalExpr(stmt.count, scope).toInt() ?? 0;
        const limit = Math.min(Math.max(n, 0), 100_000);
        if (n > 100_000) this.errors.push("repeat iteration limit");
        for (let i = 0; i < limit; i++) this.execStmt(stmt.body, scope, proc);
        return;
      }
      case "delay":
        // Cycle-based engine: treat #n as no-op so initials still run.
        if (stmt.stmt) this.execStmt(stmt.stmt, scope, proc);
        return;
      case "blocking": {
        const v = this.evalExpr(stmt.rhs, scope);
        const t = this.resolveTarget(stmt.lhs, scope);
        this.writeTarget(t, v);
        return;
      }
      case "nba": {
        const v = this.evalExpr(stmt.rhs, scope);
        const t = this.resolveTarget(stmt.lhs, scope);
        this.nba.push({ target: t, value: v });
        return;
      }
      case "sys":
        this.execSys(stmt.name, stmt.args, scope);
        return;
    }
  }

  private execSys(name: string, args: Expr[], scope: Scope): void {
    if (name === "finish" || name === "stop" || name === "fatal") {
      this.finished = true;
      this.console.push(`$${name} at t=${this.time}`);
      return;
    }
    if (name === "error") {
      this.console.push(this.formatSys(args, scope) || "$error");
      return;
    }
    if (name === "display" || name === "write" || name === "strobe" || name === "monitor") {
      this.console.push(this.formatSys(args, scope));
      if (this.console.length > 400) this.console.splice(0, this.console.length - 400);
      return;
    }
    if (name === "time") return;
  }

  private formatSys(args: Expr[], scope: Scope): string {
    if (!args.length) return "";
    const first = args[0]!;
    if (first.kind !== "str") {
      return args.map((a) => this.evalExpr(a, scope).toDisplay()).join(" ");
    }
    let fmt = first.value;
    let ai = 1;
    fmt = fmt.replace(/%(m|t|h|H|x|X|d|D|b|B|o|O|s|c)/g, (_, code: string) => {
      if (code === "m") return this.topName;
      if (code === "t") return String(this.time);
      const arg = args[ai++];
      if (!arg) return "";
      if (arg.kind === "str") return arg.value;
      const v = this.evalExpr(arg, scope);
      const c = code.toLowerCase();
      if (c === "h" || c === "x") return v.toHex();
      if (c === "b") return v.toBin();
      if (c === "d") return v.hasX ? "x" : String(v.toInt() ?? 0);
      if (c === "c") {
        const n = v.toInt();
        return n === null ? "?" : String.fromCharCode(n & 0xff);
      }
      return v.toDisplay();
    });
    return fmt;
  }

  private resolveTarget(lv: LValue, scope: Scope): Target {
    if (lv.kind === "concat") {
      return { kind: "concat", parts: lv.parts.map((p) => this.resolveTarget(p, scope)) };
    }
    if (lv.kind === "id") {
      const net = this.resolve(lv.name, scope);
      if (!net) throw new VerilogError(`unknown identifier '${lv.name}'`, lv.loc);
      return { kind: "net", net };
    }
    if (lv.kind === "index") {
      const base = this.resolveTarget(lv.base, scope);
      const idx = this.evalExpr(lv.index, scope).toInt();
      if (idx === null) throw new VerilogError("index is X", lv.loc);
      if (base.kind === "net" && base.net.isMem) return { kind: "word", net: base.net, index: idx };
      if (base.kind === "net") return { kind: "part", net: base.net, msb: idx, lsb: idx };
      if (base.kind === "word") {
        // mem[i][bit] — treat as part of a temporary; not supported as lvalue word-bit
        throw new VerilogError("nested memory bit write is not supported", lv.loc);
      }
      throw new VerilogError("invalid index lvalue", lv.loc);
    }
    if (lv.kind === "part") {
      const base = this.resolveTarget(lv.base, scope);
      const msb = this.constInt(lv.msb, scope);
      const lsb = this.constInt(lv.lsb, scope);
      if (base.kind === "net") return { kind: "part", net: base.net, msb, lsb };
      throw new VerilogError("invalid part-select lvalue", lv.loc);
    }
    throw new VerilogError("invalid lvalue", locOf(lv));
  }

  private writeTarget(t: Target, v: Logic): void {
    if (t.kind === "net") {
      if (t.net.isMem) return;
      this.writeNet(t.net, v.resize(t.net.width));
      return;
    }
    if (t.kind === "part") {
      this.writeNet(t.net, t.net.value.withSlice(t.msb, t.lsb, v));
      return;
    }
    if (t.kind === "word") {
      const words = t.net.words;
      if (!words) return;
      const i = t.index;
      if (i < 0 || i >= words.length) return;
      const nv = v.resize(t.net.width);
      if (words[i] && words[i]!.equalsBits(nv)) return;
      words[i] = nv;
      for (const w of t.net.watchers) if (w.kind === "combo") w.dirty = true;
      return;
    }
    if (t.kind === "concat") {
      let off = v.width;
      for (const p of t.parts) {
        const w = this.targetWidth(p);
        off -= w;
        this.writeTarget(p, v.slice(off + w - 1, off));
      }
    }
  }

  private targetWidth(t: Target): number {
    if (t.kind === "net") return t.net.width;
    if (t.kind === "part") return Math.abs(t.msb - t.lsb) + 1;
    if (t.kind === "word") return t.net.width;
    return t.parts.reduce((s, p) => s + this.targetWidth(p), 0);
  }

  private writeNet(net: SimNet, v: Logic): void {
    net.prev = net.value;
    if (net.value.equalsBits(v)) {
      return;
    }
    net.value = v;
    for (const w of net.watchers) if (w.kind === "combo") w.dirty = true;
  }

  evalExpr(expr: Expr, scope: Scope): Logic {
    switch (expr.kind) {
      case "num":
        return new Logic(expr.width ?? 32, expr.value, expr.xz);
      case "str": {
        // Verilog string packs 8 bits per char
        let v = 0n;
        for (const ch of expr.value) v = (v << 8n) | BigInt(ch.charCodeAt(0) & 0xff);
        return new Logic(Math.max(8, expr.value.length * 8) || 8, v);
      }
      case "id": {
        const p = scope.params.get(expr.name);
        if (p) return p;
        const net = this.resolve(expr.name, scope);
        if (!net) throw new VerilogError(`unknown identifier '${expr.name}'`, expr.loc);
        if (net.isMem) return Logic.x(net.width);
        return net.value;
      }
      case "unary": {
        const a = this.evalExpr(expr.expr, scope);
        switch (expr.op) {
          case "~":
            return a.not();
          case "!":
            return a.lnot();
          case "-":
            return Logic.fromBigInt(a.width, 0n).sub(a);
          case "+":
            return a;
          case "&":
            return a.reduceAnd();
          case "|":
            return a.reduceOr();
          case "^":
            return a.reduceXor();
          case "~&":
            return a.reduceAnd().not().resize(1);
          case "~|":
            return a.reduceOr().not().resize(1);
          case "~^":
          case "^~":
            return a.reduceXor().not().resize(1);
          default:
            return a;
        }
      }
      case "bin": {
        const l = this.evalExpr(expr.left, scope);
        const r = this.evalExpr(expr.right, scope);
        switch (expr.op) {
          case "+":
            return l.add(r);
          case "-":
            return l.sub(r);
          case "*":
            return l.mul(r);
          case "/": {
            if (r.hasX || l.hasX) return Logic.x(Math.max(l.width, r.width));
            const d = r.value === 0n ? 0n : l.value / r.value;
            return new Logic(Math.max(l.width, r.width), d);
          }
          case "%": {
            if (r.hasX || l.hasX || r.value === 0n) return Logic.x(Math.max(l.width, r.width));
            return new Logic(Math.max(l.width, r.width), l.value % r.value);
          }
          case "&":
            return l.and(r);
          case "|":
            return l.or(r);
          case "^":
            return l.xor(r);
          case "~^":
          case "^~":
            return l.xor(r).not();
          case "<<":
            return l.shl(r);
          case ">>":
            return l.shr(r);
          case "<<<":
            return l.shl(r);
          case ">>>":
            return l.ashr(r);
          case "==":
          case "===":
            return l.eq(r);
          case "!=":
          case "!==":
            return l.neq(r);
          case "<":
            return l.lt(r);
          case "<=":
            return l.le(r);
          case ">":
            return l.gt(r);
          case ">=":
            return l.ge(r);
          case "&&":
            return l.land(r);
          case "||":
            return l.lor(r);
          default:
            return l;
        }
      }
      case "ternary": {
        const c = this.evalExpr(expr.cond, scope);
        if (c.hasX) {
          const a = this.evalExpr(expr.a, scope);
          const b = this.evalExpr(expr.b, scope);
          return Logic.x(Math.max(a.width, b.width));
        }
        return c.truth().value ? this.evalExpr(expr.a, scope) : this.evalExpr(expr.b, scope);
      }
      case "concat":
        return Logic.concat(expr.parts.map((p) => this.evalExpr(p, scope)));
      case "replicate": {
        const n = this.evalExpr(expr.count, scope).toInt() ?? 0;
        return Logic.replicate(n, this.evalExpr(expr.expr, scope));
      }
      case "index": {
        const base = expr.base;
        if (base.kind === "id") {
          const net = this.resolve(base.name, scope);
          if (net?.isMem && net.words) {
            const i = this.evalExpr(expr.index, scope).toInt();
            if (i === null || i < 0 || i >= net.words.length) return Logic.x(net.width);
            return net.words[i]!;
          }
        }
        const v = this.evalExpr(expr.base, scope);
        const i = this.evalExpr(expr.index, scope).toInt();
        if (i === null) return Logic.x(1);
        return v.bitSelect(i);
      }
      case "part": {
        const v = this.evalExpr(expr.base, scope);
        const msb = this.constInt(expr.msb, scope);
        const lsb = this.constInt(expr.lsb, scope);
        return v.slice(msb, lsb);
      }
      case "sys":
        if (expr.name === "time") return Logic.fromInt(32, this.time);
        return Logic.zeros(32);
    }
  }

  private resolve(name: string, scope: Scope): SimNet | null {
    const local = scope.locals.get(name);
    if (local) return local;
    const full = join(scope.prefix, name);
    const byFull = this.nets.get(full) ?? this.nets.get(name);
    return byFull ?? null;
  }

  findNet(name: string): SimNet | null {
    return this.nets.get(name) ?? null;
  }

  private collectIds(expr: Expr, out: Set<string>): void {
    switch (expr.kind) {
      case "id":
        out.add(expr.name);
        return;
      case "unary":
        this.collectIds(expr.expr, out);
        return;
      case "bin":
        this.collectIds(expr.left, out);
        this.collectIds(expr.right, out);
        return;
      case "ternary":
        this.collectIds(expr.cond, out);
        this.collectIds(expr.a, out);
        this.collectIds(expr.b, out);
        return;
      case "concat":
        for (const p of expr.parts) this.collectIds(p, out);
        return;
      case "replicate":
        this.collectIds(expr.count, out);
        this.collectIds(expr.expr, out);
        return;
      case "index":
        this.collectIds(expr.base, out);
        this.collectIds(expr.index, out);
        return;
      case "part":
        this.collectIds(expr.base, out);
        this.collectIds(expr.msb, out);
        this.collectIds(expr.lsb, out);
        return;
      case "sys":
        for (const a of expr.args) this.collectIds(a, out);
        return;
      default:
        return;
    }
  }

  private collectStmtReads(stmt: Stmt, out: Set<string>): void {
    switch (stmt.kind) {
      case "block":
        for (const s of stmt.stmts) this.collectStmtReads(s, out);
        return;
      case "if":
        this.collectIds(stmt.cond, out);
        this.collectStmtReads(stmt.then, out);
        if (stmt.else) this.collectStmtReads(stmt.else, out);
        return;
      case "case":
        this.collectIds(stmt.expr, out);
        for (const it of stmt.items) {
          if (it.values !== "default") for (const v of it.values) this.collectIds(v, out);
          this.collectStmtReads(it.stmt, out);
        }
        return;
      case "for":
        this.collectStmtReads(stmt.init, out);
        this.collectIds(stmt.cond, out);
        this.collectStmtReads(stmt.step, out);
        this.collectStmtReads(stmt.body, out);
        return;
      case "forever":
      case "repeat":
        if (stmt.kind === "repeat") this.collectIds(stmt.count, out);
        this.collectStmtReads(stmt.body, out);
        return;
      case "delay":
        this.collectIds(stmt.delay, out);
        if (stmt.stmt) this.collectStmtReads(stmt.stmt, out);
        return;
      case "blocking":
      case "nba":
        this.collectIds(stmt.rhs, out);
        this.collectLValueReads(stmt.lhs, out);
        return;
      case "sys":
        for (const a of stmt.args) this.collectIds(a, out);
        return;
      default:
        return;
    }
  }

  private collectLValueReads(lv: LValue, out: Set<string>): void {
    if (lv.kind === "index") {
      this.collectIds(lv.index, out);
      this.collectLValueReads(lv.base, out);
    } else if (lv.kind === "part") {
      this.collectLValueReads(lv.base, out);
    } else if (lv.kind === "concat") {
      for (const p of lv.parts) this.collectLValueReads(p, out);
    }
  }

  private captureWaves(force: boolean): void {
    for (const name of this.probes) {
      const net = this.findNet(name);
      if (!net || net.isMem) continue;
      let w = this.waves.get(name);
      if (!w) {
        w = { name, width: net.width, samples: [] };
        this.waves.set(name, w);
      }
      const hex = net.value.toHex();
      const bit: WaveSample["bit"] = net.width === 1 ? net.value.bit(0) : "bus";
      const last = w.samples[w.samples.length - 1];
      if (!force && last && last.hex === hex && last.t === this.time) continue;
      if (!force && last && last.hex === hex) continue;
      w.samples.push({ t: this.time, hex, bit });
      if (w.samples.length > 2048) w.samples.splice(0, w.samples.length - 1536);
    }
  }

  private harvestUart(): void {
    if (!this.uartNet) return;
    const stb = this.uartStb;
    const fire = stb ? stb.value.bit(0) === 1 : true;
    if (!fire) return;
    const ch = this.uartNet.value.toInt();
    if (ch === null) return;
    const key = this.cycle;
    if (key === this.uartSeen) return;
    this.uartSeen = key;
    if (ch === 10) this.uart += "\n";
    else if (ch >= 32 && ch < 127) this.uart += String.fromCharCode(ch);
    else if (ch === 0) return;
    else this.uart += ".";
  }
}

function itLoc(): Loc {
  return { line: 1, col: 1 };
}
