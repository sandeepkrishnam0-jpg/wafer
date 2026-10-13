import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import { judgeProblem } from "./judge.ts";
import { plainTeach } from "./plain.ts";
import type { LearnMeta, LearnProblem } from "./types.ts";

const dir = dirname(fileURLToPath(import.meta.url));
const meta = JSON.parse(readFileSync(join(dir, "catalog-meta.json"), "utf8")) as { problems: LearnMeta[] };
const pack = JSON.parse(readFileSync(join(dir, "L01.json"), "utf8")) as Record<
  string,
  { golden: string; stub: string; why: string; clk: string; fail: string }
>;

function problem(id: string): LearnProblem {
  const row = meta.problems.find((p) => p.id === id);
  assert.ok(row, id);
  const body = pack[id];
  assert.ok(body, id);
  return { ...row, ...body };
}

describe("learn judge", () => {
  it("accepts the golden 1-bit AND", () => {
    const p = problem("L01-001");
    const r = judgeProblem(p, p.golden);
    assert.equal(r.status, "accepted", r.message);
    assert.ok(r.passed >= 8);
  });

  it("rejects OR in place of AND", () => {
    const p = problem("L01-001");
    const bad = p.golden.replace("a & b", "a | b");
    const r = judgeProblem(p, bad);
    assert.equal(r.status, "wrong", r.message);
  });

  it("reports compile error on a missing module", () => {
    const p = problem("L01-001");
    const r = judgeProblem(p, "module other(input a, output y); assign y = a; endmodule\n");
    assert.equal(r.status, "compile");
  });

  it("explains the AND in plain words, including the solution", () => {
    const p = problem("L01-001");
    const t = plainTeach(p);
    assert.match(t.why, /1-bit AND/);
    assert.match(t.math, /AND/);
    assert.match(t.inputs, /a —/);
    assert.match(t.inputs, /b —/);
    assert.match(t.outputs, /y —/);
    assert.match(t.solution, /a & b/);
    assert.match(t.math, /Boolean model/);
    assert.doesNotMatch(t.math, /Subtract model/);
  });

  it("names both inputs of the 1-bit AND", () => {
    const p = problem("L01-001");
    assert.deepEqual(
      p.ports.map((x) => `${x.dir} ${x.name}:${x.width}`),
      ["input a:1", "input b:1", "output y:1"],
    );
  });
  it("catalog has 10 levels and real port names", () => {
    const levels = new Set(meta.problems.map((p) => p.level));
    assert.equal(levels.size, 10);
    assert.ok(meta.problems.length >= 900);
    const junk = meta.problems.filter((row) =>
      row.ports.some((pt) => pt.name === "input" || pt.name === "output" || pt.name === "inout"),
    );
    assert.equal(junk.length, 0);
  });

  it("accepts every CMOS golden", () => {
    const cmosMeta = JSON.parse(readFileSync(join(dir, "cmos-meta.json"), "utf8")) as { problems: LearnMeta[] };
    const cmos = JSON.parse(readFileSync(join(dir, "cmos.json"), "utf8")) as Record<
      string,
      { golden: string; stub: string; why: string; clk: string; fail: string }
    >;
    assert.ok(cmosMeta.problems.length >= 30);
    for (const row of cmosMeta.problems) {
      const body = cmos[row.id];
      assert.ok(body, row.id);
      const r = judgeProblem({ ...row, ...body }, body.golden);
      assert.equal(r.status, "accepted", `${row.id} ${r.message}`);
    }
  });
});
