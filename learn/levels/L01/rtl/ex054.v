// L01-ex054  Absolute difference 4 (unsigned min)
// I: a,b
// O: d
// REL: d = |a-b| unsigned
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Combinational gate/mux/adder bit: `assign` is a continuous Boolean, synthesized to LUT/gate, not a flop.
// CLK: No clock. `y` tracks inputs in the same timestep (Icarus #1 delay is only TB spacing; Wafer combo settle).
// FAIL: X in → X out; two drivers on `y`; expecting `y` to hold after inputs change; mux select glitch if used as a clock.
// DEBUG: Truth-table two vectors. Wafer ALU lab. GTKWave: a,b,y should be simultaneous.
module l01_ex054 (input [3:0] a, input [3:0] b, output [3:0] d);
  assign d = (a > b) ? (a - b) : (b - a);
endmodule

`ifdef SIM
module tb;
  reg [3:0] a,b;
  wire [3:0] d;
  l01_ex054 dut(.a(a),.b(b),.d(d));
  initial begin
    a=4'd2; b=4'd7; #1; if(d!==4'd5) $fatal;

    $display("L-PASS l01_ex054");
    $finish;
  end
endmodule
`endif
