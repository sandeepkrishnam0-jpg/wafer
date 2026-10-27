import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { ADDER_RTL, compilePhysical } from "./physical.ts";

const FLOP = `module dut(input clk, input a, input b, output y, output reg q);
  assign y = a & b;
  always @(posedge clk) q <= a ^ b;
endmodule
`;

describe("educational place and route", () => {
  it("maps an AND and a flip-flop, routes, and writes a GDS header", () => {
    const pd = compilePhysical(FLOP, "dut");
    assert.equal(pd.ok, true);
    assert.ok(pd.gates.some((g) => g.kind === "AND2" && g.y === "y"));
    assert.ok(pd.gates.some((g) => g.kind === "XOR2"));
    assert.ok(pd.gates.some((g) => g.kind === "DFF" && g.y === "q"));
    assert.ok(pd.routes.some((r) => r.ok));
    assert.ok(Number.isFinite(pd.wns));
    assert.match(pd.netlist, /AND2/);
    assert.match(pd.defRouted, /ROUTED METAL1/);
    assert.equal(pd.gds[2], 0x00);
    assert.equal(pd.gds[3], 0x02);
    assert.ok(pd.gds.length > 40);
  });

  it("ripples a 4-bit adder into gates and a timing report", () => {
    const pd = compilePhysical(ADDER_RTL, "adder4");
    assert.equal(pd.ok, true);
    assert.ok(pd.gates.filter((g) => g.kind === "XOR2").length >= 4);
    assert.ok(pd.wns > -30 && pd.wns < 20);
    assert.match(pd.defPlaced, /COMPONENTS/);
    assert.match(pd.netlist, /input \[3:0\] a/);
    assert.match(pd.netlist, /output \[3:0\] y/);
    assert.ok(pd.routes.some((r) => r.net === "a[0]" && r.ok));
    assert.equal(pd.routes.filter((r) => !r.ok).length, 0);
  });

  it("does not invent gates when the RTL does not parse", () => {
    const pd = compilePhysical("module nope(");
    assert.equal(pd.ok, false);
    assert.equal(pd.gates.length, 0);
  });
});
