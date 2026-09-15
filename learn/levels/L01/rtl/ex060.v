// L01-ex060  Min of two 4-bit
// I: a,b
// O: m
// REL: m = min(a,b)
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Combinational gate/mux/adder bit: `assign` is a continuous Boolean, synthesized to LUT/gate, not a flop.
// CLK: No clock. `y` tracks inputs in the same timestep (Icarus #1 delay is only TB spacing; Wafer combo settle).
// FAIL: X in → X out; two drivers on `y`; expecting `y` to hold after inputs change; mux select glitch if used as a clock.
// DEBUG: Truth-table two vectors. Wafer ALU lab. GTKWave: a,b,y should be simultaneous.
module l01_ex060 (input [3:0] a, input [3:0] b, output [3:0] m);
  assign m = (a < b) ? a : b;
endmodule

`ifdef SIM
module tb;
  reg [3:0] a,b;
  wire [3:0] m;
  l01_ex060 dut(.a(a),.b(b),.m(m));
  initial begin
    a=4'd8; b=4'd3; #1; if(m!==4'd3) $fatal;

    $display("L-PASS l01_ex060");
    $finish;
  end
endmodule
`endif
