import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { analyzeFlow, gdsSketch } from "./analyze.ts";

const SRC = `module dut(input clk, input a, input b, output y, output reg q);
  assign y = a & b;
  always @(posedge clk) q <= a ^ b;
endmodule
`;

describe("flow sketch", () => {
  it("extracts a combo cell and a flop", () => {
    const r = analyzeFlow(SRC);
    assert.equal(r.ok, true);
    assert.ok(r.cells.some((c) => c.kind === "combo" && c.expr.includes("&")));
    assert.ok(r.cells.some((c) => c.kind === "seq"));
    assert.match(r.sdc, /create_clock/);
    assert.match(gdsSketch(r, "dut"), /METAL1/);
  });

  it("reports a parse error instead of inventing gates", () => {
    const r = analyzeFlow("module nope(");
    assert.equal(r.ok, false);
    assert.equal(r.cells.length, 0);
    assert.equal(r.lints[0]?.level, "error");
  });
});
