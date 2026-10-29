import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { EXAMPLES } from "../soc/examples.ts";
import { ADDER_RTL, compilePhysical, type PdRoute } from "./physical.ts";

const FLOP = `module dut(input clk, input a, input b, output y, output reg q);
  assign y = a & b;
  always @(posedge clk) q <= a ^ b;
endmodule
`;

function sharedEdges(routes: PdRoute[]): number {
  const used = new Map<string, string>();
  let hits = 0;
  for (const r of routes) {
    for (let i = 1; i < r.points.length; i++) {
      const a = r.points[i - 1]!;
      const b = r.points[i]!;
      const x1 = Math.min(a.x, b.x);
      const x2 = Math.max(a.x, b.x);
      const y1 = Math.min(a.y, b.y);
      const y2 = Math.max(a.y, b.y);
      const key = `${x1},${y1}|${x2},${y2}`;
      const owner = used.get(key);
      if (owner && owner !== r.net) hits++;
      else used.set(key, r.net);
    }
  }
  return hits;
}

describe("educational place and route", () => {
  it("maps an AND and a flip-flop, routes, and writes a GDS header", () => {
    const pd = compilePhysical(FLOP, "dut");
    assert.equal(pd.ok, true);
    assert.ok(pd.gates.some((g) => g.kind === "AND2" && g.y === "y"));
    assert.ok(pd.gates.some((g) => g.kind === "XOR2"));
    assert.ok(pd.gates.some((g) => g.kind === "DFF" && g.y === "q"));
    assert.equal(pd.routes.filter((r) => !r.ok).length, 0);
    assert.equal(sharedEdges(pd.routes), 0);
    assert.ok(pd.wns >= 0);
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
    assert.ok(pd.wns >= 0);
    assert.match(pd.netlist, /input \[3:0\] a/);
    assert.match(pd.netlist, /output \[3:0\] y/);
    assert.ok(pd.routes.some((r) => r.net === "a[0]" && r.ok));
    assert.equal(pd.routes.filter((r) => !r.ok).length, 0);
    assert.equal(sharedEdges(pd.routes), 0);
    assert.match(pd.defPlaced, /COMPONENTS/);
  });

  it("floorplans PicoSoC itself and closes the 20 ns clock", () => {
    const pico = EXAMPLES.find((e) => e.id === "picocore");
    assert.ok(pico);
    const pd = compilePhysical(pico.source, pico.top);
    assert.equal(pd.top, "picocore");
    assert.ok(pd.gates.length > 0);
    assert.equal(pd.routes.filter((r) => !r.ok).length, 0);
    assert.equal(sharedEdges(pd.routes), 0);
    assert.ok(pd.wns >= 0);
  });

  it("does not invent gates when the RTL does not parse", () => {
    const pd = compilePhysical("module nope(");
    assert.equal(pd.ok, false);
    assert.equal(pd.gates.length, 0);
  });
});
