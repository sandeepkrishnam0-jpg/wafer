import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { Simulator } from "../verilog/index.ts";
import { lowerSystemVerilog } from "./lower.ts";

describe("systemverilog teaching lower", () => {
  it("leaves Verilog-2001 alone", () => {
    const src = "module m(input a, output y); assign y = a; endmodule\n";
    const out = lowerSystemVerilog(src);
    assert.equal(out.source, src);
    assert.equal(out.notes.length, 0);
  });

  it("runs always_ff on the event queue", () => {
    const src = `module glow_ff(input logic clk, input logic rst, input logic d, output logic q);
      always_ff @(posedge clk) begin
        if (rst) q <= 1'b0;
        else q <= d;
      end
    endmodule`;
    const sim = Simulator.fromSource(src, "glow_ff");
    sim.resetHarness();
    sim.poke("d", 1);
    sim.stepCycle();
    sim.stepCycle();
    sim.stepCycle();
    assert.equal(sim.peek("q")?.toInt(), 1);
  });

  it("runs an enum state name", () => {
    const src = `module glow_fsm(input logic clk, input logic rst, input logic go, output logic y);
      typedef enum logic [1:0] { IDLE = 2'd0, RUN = 2'd1 } st_e;
      st_e state;
      always_ff @(posedge clk) begin
        if (rst) state <= IDLE;
        else if (go) state <= RUN;
      end
      assign y = (state == RUN);
    endmodule`;
    const sim = Simulator.fromSource(src, "glow_fsm");
    sim.resetHarness();
    sim.stepCycle();
    sim.stepCycle();
    assert.equal(sim.peek("y")?.toInt(), 0);
    sim.poke("go", 1);
    sim.stepCycle();
    assert.equal(sim.peek("y")?.toInt(), 1);
  });

  it("refuses an interface", () => {
    assert.throws(() => lowerSystemVerilog("interface bus; logic cyc; endinterface\n"), /interface/);
  });
});
