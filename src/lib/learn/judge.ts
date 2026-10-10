import { Simulator, VerilogError } from "../verilog/index.ts";
import { parseVerilog } from "../verilog/parser.ts";
import type { CaseResult, JudgeResult, LearnPort, LearnProblem, TestCase, Vector } from "./types";

const CLK_RST = new Set(["clk", "rst", "reset", "rst_n", "rstn", "rst_n_async"]);

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a += 0x6d2b79f5;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashId(id: string): number {
  let h = 2166136261;
  for (let i = 0; i < id.length; i++) h = Math.imul(h ^ id.charCodeAt(i), 16777619);
  return h >>> 0;
}

export function dataInputs(ports: LearnPort[]): LearnPort[] {
  return ports.filter((p) => p.dir === "input" && !CLK_RST.has(p.name));
}

export function dataOutputs(ports: LearnPort[]): LearnPort[] {
  return ports.filter((p) => p.dir === "output");
}

function mask(width: number): number {
  if (width >= 31) return 0x7fffffff;
  return (1 << width) - 1;
}

function randomVec(ports: LearnPort[], rnd: () => number): Vector {
  const v: Vector = {};
  for (const p of ports) v[p.name] = Math.floor(rnd() * (mask(p.width) + 1)) & mask(p.width);
  return v;
}

function walking(ports: LearnPort[]): Vector[] {
  const out: Vector[] = [];
  for (const p of ports) {
    const bits = Math.min(p.width, 8);
    for (let i = 0; i < bits; i++) {
      const v: Vector = {};
      for (const q of ports) v[q.name] = 0;
      v[p.name] = (1 << i) & mask(p.width);
      out.push(v);
    }
  }
  return out;
}

export function buildTests(p: LearnProblem): TestCase[] {
  const ins = dataInputs(p.ports);
  const rnd = mulberry32(hashId(p.id));
  const tests: TestCase[] = [];
  const zeros: Vector = {};
  const ones: Vector = {};
  for (const q of ins) {
    zeros[q.name] = 0;
    ones[q.name] = mask(q.width);
  }

  if (!p.seq) {
    const totalBits = ins.reduce((s, q) => s + q.width, 0);
    const vis: Vector[] = [zeros, ones, ...walking(ins).slice(0, 4)];
    if (totalBits > 0 && totalBits <= 6) {
      const max = 1 << totalBits;
      for (let i = 0; i < max; i++) {
        const v: Vector = {};
        let acc = i;
        for (const q of ins) {
          const m = mask(q.width);
          v[q.name] = acc & m;
          acc >>= q.width;
        }
        vis.push(v);
      }
    }
    while (vis.length < 4) vis.push(randomVec(ins, rnd));
    vis.slice(0, 4).forEach((steps, i) => {
      tests.push({ id: `ex${i + 1}`, hidden: false, steps: [steps] });
    });
    for (let i = 0; i < 8; i++) {
      tests.push({ id: `h${i + 1}`, hidden: true, steps: [randomVec(ins, rnd)] });
    }
    return tests;
  }

  const visSteps: Vector[] = [zeros, ones];
  for (let i = 0; i < 6; i++) visSteps.push(randomVec(ins, rnd));
  tests.push({ id: "ex1", hidden: false, steps: visSteps.slice(0, 8) });
  const hid: Vector[] = [];
  for (let i = 0; i < 12; i++) hid.push(randomVec(ins, rnd));
  tests.push({ id: "h1", hidden: true, steps: hid });
  return tests;
}

function applyVec(sim: Simulator, vec: Vector): void {
  for (const [name, value] of Object.entries(vec)) {
    try {
      sim.poke(name, value);
    } catch {
      /* missing net */
    }
  }
}

function readOuts(sim: Simulator, outs: LearnPort[]): Record<string, string> {
  const got: Record<string, string> = {};
  for (const p of outs) {
    const v = sim.peek(p.name);
    got[p.name] = v ? (v.hasX ? "x" : v.toHex()) : "?";
  }
  return got;
}

function equalOut(a: Record<string, string>, b: Record<string, string>): boolean {
  for (const k of Object.keys(a)) {
    if (a[k] !== b[k]) return false;
  }
  return true;
}

function boot(src: string, top: string): Simulator {
  const sim = Simulator.fromSource(src, top);
  sim.resetHarness();
  return sim;
}

function runCase(sim: Simulator, p: LearnProblem, tc: TestCase): Record<string, string> {
  sim.resetHarness();
  const outs = dataOutputs(p.ports);
  if (!p.seq) {
    applyVec(sim, tc.steps[0] ?? {});
    return readOuts(sim, outs);
  }
  sim.runCycles(2);
  for (const step of tc.steps) {
    applyVec(sim, step);
    sim.stepCycle();
  }
  return readOuts(sim, outs);
}

export function judgeProblem(p: LearnProblem, userSrc: string): JudgeResult {
  const t0 = performance.now();
  const tests = buildTests(p);
  const outs = dataOutputs(p.ports);
  if (outs.length === 0) {
    return { status: "error", message: "No output ports to check.", ms: 0, passed: 0, total: 0, cases: [] };
  }
  let golden: Simulator;
  let user: Simulator;
  try {
    golden = boot(p.golden, p.top);
  } catch (e) {
    return {
      status: "error",
      message: e instanceof Error ? e.message : String(e),
      ms: performance.now() - t0,
      passed: 0,
      total: tests.length,
      cases: [],
    };
  }
  try {
    const mods = parseVerilog(userSrc);
    if (!mods.some((m) => m.name === p.top)) {
      return {
        status: "compile",
        message: `Compile error. Keep module ${p.top} and the given ports.`,
        ms: performance.now() - t0,
        passed: 0,
        total: tests.length,
        cases: [],
      };
    }
    user = boot(userSrc, p.top);
  } catch (e) {
    const msg =
      e instanceof VerilogError
        ? `${e.line}:${e.col} ${e.message}`
        : e instanceof Error
          ? e.message
          : String(e);
    return {
      status: "compile",
      message: `Compile error. Keep module ${p.top} and the given ports.\n${msg}`,
      ms: performance.now() - t0,
      passed: 0,
      total: tests.length,
      cases: [],
    };
  }

  const cases: CaseResult[] = [];
  for (const tc of tests) {
    try {
      const expected = runCase(golden, p, tc);
      const got = runCase(user, p, tc);
      const ok = equalOut(expected, got);
      cases.push({
        id: tc.id,
        hidden: tc.hidden,
        ok,
        cycles: p.seq ? 2 + tc.steps.length : 0,
        expected: tc.hidden && !ok ? { _: "hidden" } : expected,
        got: tc.hidden && !ok ? { _: "hidden" } : got,
        detail: ok ? undefined : mismatch(expected, got, tc.hidden),
      });
    } catch (e) {
      cases.push({
        id: tc.id,
        hidden: tc.hidden,
        ok: false,
        cycles: 0,
        expected: {},
        got: {},
        detail: e instanceof Error ? e.message : String(e),
      });
    }
  }
  const passed = cases.filter((c) => c.ok).length;
  const ms = performance.now() - t0;
  const firstFail = cases.find((c) => !c.ok);
  if (!firstFail) {
    return { status: "accepted", message: `Accepted  ${passed}/${cases.length}`, ms, passed, total: cases.length, cases };
  }
  return {
    status: "wrong",
    message: firstFail.hidden
      ? `Wrong Answer on hidden test ${firstFail.id}`
      : `Wrong Answer on ${firstFail.id}${firstFail.detail ? ` — ${firstFail.detail}` : ""}`,
    ms,
    passed,
    total: cases.length,
    cases,
  };
}

function mismatch(exp: Record<string, string>, got: Record<string, string>, hidden: boolean): string {
  if (hidden) return "hidden";
  const bits = Object.keys(exp)
    .filter((k) => exp[k] !== got[k])
    .map((k) => `${k} exp=${exp[k]} got=${got[k]}`);
  return bits.slice(0, 4).join(", ");
}

export function sampleIo(p: LearnProblem): { poke: Vector; expected: Record<string, string> }[] {
  const tests = buildTests(p).filter((t) => !t.hidden).slice(0, 3);
  try {
    const golden = boot(p.golden, p.top);
    return tests.map((tc) => ({
      poke: tc.steps[tc.steps.length - 1] ?? {},
      expected: runCase(golden, p, tc),
    }));
  } catch {
    return [];
  }
}
