#!/usr/bin/env node
/**
 * Build the in-app Learn catalog from learn/levels/Lxx/rtl/*.v
 * Meta (list UI) is one JSON; golden/stub split per level so the app
 * can lazy-load only the level being solved.
 */
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { parseVerilog } from "../../src/lib/verilog/parser.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");
const levelsDir = join(root, "learn/levels");

const LEVEL_TAGS = {
  1: ["combo", "gates"],
  2: ["combo", "alu"],
  3: ["seq", "flops"],
  4: ["seq", "fsm"],
  5: ["seq", "memory"],
  6: ["seq", "serial"],
  7: ["seq", "cpu"],
  8: ["seq", "bus"],
  9: ["asic", "tpu"],
  10: ["soc", "sv"],
};

function diffOf(level) {
  if (level <= 2) return "Easy";
  if (level <= 5) return "Medium";
  if (level <= 8) return "Hard";
  return "Expert";
}

function headerField(src, key) {
  const re = new RegExp(`^// ${key}:\\s*(.*)$`, "m");
  return (src.match(re)?.[1] ?? "").trim();
}

function titleOf(src, fallback) {
  const m = src.match(/^\/\/ L\d+-ex\d+\s+(.*)$/m);
  return (m?.[1] ?? fallback).trim();
}

function dutSource(src) {
  return src.split("`ifdef SIM")[0].replace(/\s+$/, "\n");
}

function constNum(expr, params) {
  if (!expr) return null;
  if (expr.kind === "num") {
    const n = typeof expr.value === "bigint" ? Number(expr.value) : Number(expr.value);
    return Number.isFinite(n) ? n : null;
  }
  if (expr.kind === "id") {
    return Object.prototype.hasOwnProperty.call(params, expr.name) ? params[expr.name] : null;
  }
  if (expr.kind === "unary") {
    const v = constNum(expr.expr, params);
    if (v == null) return null;
    if (expr.op === "+") return v;
    if (expr.op === "-") return -v;
    return null;
  }
  if (expr.kind === "bin") {
    const l = constNum(expr.left, params);
    const r = constNum(expr.right, params);
    if (l == null || r == null) return null;
    if (expr.op === "+") return l + r;
    if (expr.op === "-") return l - r;
    if (expr.op === "*") return l * r;
    if (expr.op === "/" && r !== 0) return Math.trunc(l / r);
    return null;
  }
  return null;
}

function portsFromMod(mod) {
  const params = {};
  for (const p of mod.params ?? []) {
    const v = constNum(p.value, params);
    if (v != null) params[p.name] = v;
  }
  const ports = [];
  for (const p of mod.ports ?? []) {
    let width = 1;
    if (p.packed) {
      const msb = constNum(p.packed.msb, params);
      const lsb = constNum(p.packed.lsb, params);
      if (msb == null || lsb == null) return null;
      width = Math.abs(msb - lsb) + 1;
      if (width < 1 || width > 128) return null;
    }
    for (const n of p.names) ports.push({ name: n.name, dir: p.dir, width });
  }
  return ports.length ? ports : null;
}

function moduleSig(dut) {
  let mods;
  try {
    mods = parseVerilog(dut);
  } catch {
    return null;
  }
  const mod = mods?.[0];
  if (!mod) return null;
  const ports = portsFromMod(mod);
  if (!ports) return null;
  return { top: mod.name, ports };
}

function stubOf(dut, rel) {
  const m = dut.match(/\bmodule\s+[\s\S]*?\)\s*;/);
  if (!m) return `module dut;\n  // ${rel}\nendmodule\n`;
  return `${m[0]}\n  // TODO: implement REL — ${rel}\nendmodule\n`;
}

function waferOk(dut, top) {
  try {
    const mods = parseVerilog(dut);
    return mods.some((x) => x.name === top);
  } catch {
    return false;
  }
}

const problems = [];
let skipped = 0;
for (const level of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]) {
  const dir = join(levelsDir, `L${String(level).padStart(2, "0")}`, "rtl");
  const files = readdirSync(dir).filter((f) => f.endsWith(".v")).sort();
  for (const file of files) {
    const src = readFileSync(join(dir, file), "utf8");
    const n = Number((file.match(/ex(\d+)/) ?? [])[1] ?? 0);
    const dut = dutSource(src);
    const sig = moduleSig(dut);
    if (!sig || sig.ports.length === 0) {
      skipped++;
      continue;
    }
    if (!waferOk(dut, sig.top)) {
      skipped++;
      continue;
    }
    const rel = headerField(src, "REL");
    problems.push({
      id: `L${String(level).padStart(2, "0")}-${String(n).padStart(3, "0")}`,
      level,
      n,
      title: titleOf(src, sig.top),
      diff: diffOf(level),
      tags: LEVEL_TAGS[level],
      i: headerField(src, "I"),
      o: headerField(src, "O"),
      rel,
      why: headerField(src, "WHY"),
      clk: headerField(src, "CLK"),
      fail: headerField(src, "FAIL"),
      top: sig.top,
      ports: sig.ports,
      golden: dut.trim() + "\n",
      stub: stubOf(dut, rel),
      seq: sig.ports.some((p) => p.name === "clk"),
    });
  }
}

const outDir = join(root, "src/lib/learn");
mkdirSync(outDir, { recursive: true });

const meta = problems.map((p) => ({
  id: p.id,
  level: p.level,
  n: p.n,
  title: p.title,
  diff: p.diff,
  tags: p.tags,
  i: p.i,
  o: p.o,
  rel: p.rel,
  top: p.top,
  ports: p.ports,
  seq: p.seq,
}));
writeFileSync(join(outDir, "catalog-meta.json"), JSON.stringify({ count: meta.length, problems: meta }));

for (const level of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]) {
  const pack = {};
  for (const p of problems.filter((x) => x.level === level)) {
    pack[p.id] = { golden: p.golden, stub: p.stub, why: p.why, clk: p.clk, fail: p.fail };
  }
  writeFileSync(join(outDir, `L${String(level).padStart(2, "0")}.json`), JSON.stringify(pack));
}

const mdDir = join(root, "learn/problems");
mkdirSync(mdDir, { recursive: true });
const byLevel = {};
for (const p of problems) (byLevel[p.level] ??= []).push(p);
let md = `# Learn problems (in-app judge)\n\n`;
md += `${problems.length} Wafer-legal problems from \`learn/levels\` (skipped ${skipped}).\n\n`;
md += `In the app open **Learn**. Stub in the editor, **Submit** compares your DUT to the hidden golden on the same vectors.\n\n`;
md += `Solutions live in \`learn/levels/Lxx/rtl/exNNN.v\`. WHY / CLK / FAIL are in the problem statement and in each file header.\n\n`;
for (const level of Object.keys(byLevel).map(Number).sort((a, b) => a - b)) {
  const rows = byLevel[level];
  md += `## L${String(level).padStart(2, "0")} — ${rows[0].diff} (${rows.length})\n\n`;
  md += `| # | Id | Title | I | O |\n|---|---|---|---|---|\n`;
  for (const p of rows) {
    md += `| ${String(p.n).padStart(3, "0")} | \`${p.id}\` | ${p.title.replace(/\|/g, "/")} | ${p.i.replace(/\|/g, "/")} | ${p.o.replace(/\|/g, "/")} |\n`;
  }
  md += `\n`;
}
writeFileSync(join(mdDir, "CATALOG.md"), md);

const sizes = readdirSync(outDir)
  .filter((f) => f.endsWith(".json"))
  .map((f) => `${f} ${Math.round(readFileSync(join(outDir, f)).length / 1024)}k`);
console.log(`learn catalog: ${problems.length} problems, skipped ${skipped}`);
console.log(sizes.join("\n"));
