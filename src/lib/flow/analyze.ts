import type { Expr, Item, LValue, Module, Stmt } from "../verilog/ast.ts";
import { VerilogError } from "../verilog/ast.ts";
import { parseVerilog } from "../verilog/parser.ts";

export type FlowCell = {
  id: string;
  name: string;
  kind: "combo" | "seq" | "macro";
  expr: string;
  line: number;
};

export type FlowLint = { level: "error" | "warn" | "note"; line: number; text: string };

export type FlowReport = {
  ok: boolean;
  modules: { name: string; ports: { name: string; dir: string }[] }[];
  lints: FlowLint[];
  sdc: string;
  cells: FlowCell[];
  clocks: string[];
};

function exprText(e: Expr): string {
  switch (e.kind) {
    case "num":
      return e.width ? `${e.width}'d${e.value}` : String(e.value);
    case "id":
      return e.name;
    case "str":
      return JSON.stringify(e.value);
    case "unary":
      return `${e.op}${exprText(e.expr)}`;
    case "bin":
      return `(${exprText(e.left)} ${e.op} ${exprText(e.right)})`;
    case "ternary":
      return `(${exprText(e.cond)} ? ${exprText(e.a)} : ${exprText(e.b)})`;
    case "concat":
      return `{${e.parts.map(exprText).join(", ")}}`;
    case "replicate":
      return `{${exprText(e.count)}{${exprText(e.expr)}}}`;
    case "index":
      return `${exprText(e.base)}[${exprText(e.index)}]`;
    case "part":
      return `${exprText(e.base)}[${exprText(e.msb)}:${exprText(e.lsb)}]`;
    case "sys":
      return `$${e.name}()`;
    default:
      return "…";
  }
}

function lvalText(l: LValue): string {
  switch (l.kind) {
    case "id":
      return l.name;
    case "index":
      return `${lvalText(l.base)}[${exprText(l.index)}]`;
    case "part":
      return `${lvalText(l.base)}[${exprText(l.msb)}:${exprText(l.lsb)}]`;
    case "concat":
      return `{${l.parts.map(lvalText).join(", ")}}`;
    default:
      return "?";
  }
}

function walkStmt(s: Stmt, acc: { blocking: boolean; caseNoDefault: boolean }): void {
  switch (s.kind) {
    case "blocking":
      acc.blocking = true;
      break;
    case "case":
      if (!s.items.some((it) => it.values === "default")) acc.caseNoDefault = true;
      for (const it of s.items) walkStmt(it.stmt, acc);
      break;
    case "block":
      for (const c of s.stmts) walkStmt(c, acc);
      break;
    case "if":
      walkStmt(s.then, acc);
      if (s.else) walkStmt(s.else, acc);
      break;
    case "for":
      walkStmt(s.init, acc);
      walkStmt(s.step, acc);
      walkStmt(s.body, acc);
      break;
    case "forever":
    case "repeat":
      walkStmt(s.body, acc);
      break;
    default:
      break;
  }
}

function cellsOf(mod: Module): FlowCell[] {
  const cells: FlowCell[] = [];
  let n = 0;
  const push = (kind: FlowCell["kind"], name: string, expr: string, line: number) => {
    cells.push({ id: `c${n++}`, name, kind, expr, line });
  };
  for (const item of mod.items) addItem(item, push);
  return cells;
}

function addItem(item: Item, push: (kind: FlowCell["kind"], name: string, expr: string, line: number) => void): void {
  if (item.kind === "assign") {
    push("combo", lvalText(item.lhs), exprText(item.rhs), item.loc.line);
  } else if (item.kind === "always") {
    const edge = item.sens.find((s) => s.kind === "posedge" || s.kind === "negedge");
    const clk = edge ? exprText(edge.expr) : "";
    push(edge ? "seq" : "combo", edge ? `flop @${clk}` : "combo cloud", edge ? "stores on the clock edge" : "recomputes when inputs change", item.loc.line);
  } else if (item.kind === "instance") {
    const pins = item.conns
      .map((c) => (c.kind === "named" ? `.${c.port}(${c.expr ? exprText(c.expr) : ""})` : ""))
      .filter(Boolean)
      .slice(0, 4)
      .join(" ");
    push("macro", item.instName, `${item.modName} ${pins}`, item.loc.line);
  }
}

function isResetName(name: string): boolean {
  return name === "rst" || name === "reset" || name === "rst_n" || name === "reset_n" || name.includes("rst");
}

function collectExpr(e: Expr, names: Set<string>, arith: { hit: boolean }): void {
  switch (e.kind) {
    case "id":
      names.add(e.name);
      break;
    case "bin":
      if (e.op === "+" || e.op === "-") arith.hit = true;
      collectExpr(e.left, names, arith);
      collectExpr(e.right, names, arith);
      break;
    case "unary":
      collectExpr(e.expr, names, arith);
      break;
    case "ternary":
      collectExpr(e.cond, names, arith);
      collectExpr(e.a, names, arith);
      collectExpr(e.b, names, arith);
      break;
    case "concat":
      e.parts.forEach((p) => collectExpr(p, names, arith));
      break;
    case "replicate":
      collectExpr(e.count, names, arith);
      collectExpr(e.expr, names, arith);
      break;
    case "index":
      collectExpr(e.base, names, arith);
      collectExpr(e.index, names, arith);
      break;
    case "part":
      collectExpr(e.base, names, arith);
      break;
    default:
      break;
  }
}

function collectStmt(s: Stmt, names: Set<string>, arith: { hit: boolean }): void {
  switch (s.kind) {
    case "blocking":
    case "nba":
      collectExpr(s.rhs, names, arith);
      break;
    case "block":
      s.stmts.forEach((c) => collectStmt(c, names, arith));
      break;
    case "if":
      collectExpr(s.cond, names, arith);
      collectStmt(s.then, names, arith);
      if (s.else) collectStmt(s.else, names, arith);
      break;
    case "case":
      collectExpr(s.expr, names, arith);
      s.items.forEach((it) => collectStmt(it.stmt, names, arith));
      break;
    case "for":
      collectStmt(s.init, names, arith);
      collectExpr(s.cond, names, arith);
      collectStmt(s.step, names, arith);
      collectStmt(s.body, names, arith);
      break;
    case "forever":
    case "repeat":
      collectStmt(s.body, names, arith);
      break;
    default:
      break;
  }
}

function lintsOf(mods: Module[]): FlowLint[] {
  const out: FlowLint[] = [];
  if (!mods.length) out.push({ level: "error", line: 1, text: "No module. Synthesis has nothing to map." });
  for (const mod of mods) {
    let assigns = 0;
    let seq = 0;
    for (const item of mod.items) {
      if (item.kind === "initial") {
        out.push({
          level: "warn",
          line: item.loc.line,
          text: "initial runs in this simulator. A real synth tool drops it, so it will not be in GDS.",
        });
      }
      if (item.kind === "assign") {
        assigns++;
        const arith = { hit: false };
        collectExpr(item.rhs, new Set(), arith);
        if (arith.hit) {
          out.push({
            level: "note",
            line: item.loc.line,
            text: "A + or - here is a chain of gates, not one cell. Shorten the clock on SDC and the slack graph goes negative.",
          });
        }
      }
      if (item.kind === "always") {
        const edge = item.sens.some((s) => s.kind === "posedge" || s.kind === "negedge");
        if (edge) seq++;
        const acc = { blocking: false, caseNoDefault: false };
        walkStmt(item.body, acc);
        const names = new Set<string>();
        const arith = { hit: false };
        collectStmt(item.body, names, arith);
        if (edge && ![...names].some(isResetName)) {
          out.push({
            level: "note",
            line: item.loc.line,
            text: "This clocked always names no reset. On a chip that flop powers up unknown until a reset or a load.",
          });
        }
        if (arith.hit) {
          out.push({
            level: "note",
            line: item.loc.line,
            text: "A + or - inside the clock is a ripple. A short period on SDC makes worst slack negative. Lengthen the period or pipeline the add.",
          });
        }
        if (edge && acc.blocking) {
          out.push({
            level: "warn",
            line: item.loc.line,
            text: "Blocking = inside a clocked always. Use <= so every flop sees the old value.",
          });
        }
        if (acc.caseNoDefault) {
          out.push({
            level: "warn",
            line: item.loc.line,
            text: "case without default. Synth may infer a latch, which this sketch will not place as a clean flop.",
          });
        }
      }
    }
    if (assigns === 0 && seq === 0 && !mod.items.some((i) => i.kind === "instance")) {
      out.push({ level: "note", line: mod.loc.line, text: `${mod.name} has no assign, always, or instance yet.` });
    }
  }
  if (!out.length) out.push({ level: "note", line: 1, text: "No latch or blocking-clock warnings in this subset check." });
  return out;
}

function sdcOf(mods: Module[]): { text: string; clocks: string[] } {
  const clocks = new Set<string>();
  for (const mod of mods) {
    for (const p of mod.ports) {
      if (p.dir !== "input") continue;
      for (const n of p.names) {
        if (n.name === "clk" || n.name.endsWith("clk")) clocks.add(n.name);
      }
    }
  }
  const lines = [
    "# Teaching SDC — not a foundry constraint file.",
    clocks.size
      ? [...clocks].map((c) => `create_clock -name ${c} -period 20.0 [get_ports ${c}]`).join("\n")
      : "# No clock port. This block is combinational. STA still needs a virtual clock on the outputs.",
    "set_input_delay 2.0 -clock " + ([...clocks][0] ?? "vclk") + " [all_inputs]",
    "set_output_delay 2.0 -clock " + ([...clocks][0] ?? "vclk") + " [all_outputs]",
  ];
  return { text: lines.join("\n"), clocks: [...clocks] };
}

export function analyzeFlow(src: string): FlowReport {
  try {
    const mods = parseVerilog(src);
    const sdc = sdcOf(mods);
    const cells = mods.flatMap(cellsOf).slice(0, 48);
    return {
      ok: true,
      modules: mods.map((m) => ({
        name: m.name,
        ports: m.ports.flatMap((p) => p.names.map((n) => ({ name: n.name, dir: p.dir }))),
      })),
      lints: lintsOf(mods),
      sdc: sdc.text,
      cells,
      clocks: sdc.clocks,
    };
  } catch (err) {
    const line = err instanceof VerilogError ? err.line : 1;
    const message = err instanceof Error ? err.message : "parse failed";
    return {
      ok: false,
      modules: [],
      lints: [{ level: "error", line, text: message }],
      sdc: "# Parse failed. Fix RTL before constraints.",
      cells: [],
      clocks: [],
    };
  }
}

export function gdsSketch(report: FlowReport, top: string): string {
  const cells = report.cells.length ? report.cells : [{ id: "empty", name: top || "dut", kind: "combo" as const, expr: "", line: 1 }];
  const body = cells
    .map((c, i) => {
      const col = i % 4;
      const row = Math.floor(i / 4);
      const x = 10 + col * 22;
      const y = 16 + row * 18;
      return `BOUNDARY METAL1 ${x} ${y} ${x + 16} ${y + 10} ; # ${c.kind} ${c.name}`;
    })
    .join("\n");
  return [
    "HEADER teaching-sketch;",
    "BGNLIB;",
    `STRNAME ${top || "dut"};`,
    "# Not a SKY130/GDS binary. Polygons are a picture of the cells this page extracted.",
    body,
    "ENDSTR;",
    "ENDLIB;",
    "",
  ].join("\n");
}
