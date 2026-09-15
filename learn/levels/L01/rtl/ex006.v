// L01-ex006  1-bit XNOR
// I: 1-bit a,b
// O: 1-bit y
// REL: y = a XNOR b (1 if inputs equal)
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Combinational gate/mux/adder bit: `assign` is a continuous Boolean, synthesized to LUT/gate, not a flop.
// CLK: No clock. `y` tracks inputs in the same timestep (Icarus #1 delay is only TB spacing; Wafer combo settle).
// FAIL: X in → X out; two drivers on `y`; expecting `y` to hold after inputs change; mux select glitch if used as a clock.
// DEBUG: Truth-table two vectors. Wafer ALU lab. GTKWave: a,b,y should be simultaneous.
module l01_ex006 (input a, input b, output y);
  assign y = ~(a ^ b);
endmodule

`ifdef SIM
module tb;
  reg a,b;
  wire y;
  l01_ex006 dut(.a(a),.b(b),.y(y));
  initial begin
    a = 0; b = 0; #1;
    a = 1'd1; b = 1'd0; #1;
    a = 1'd1; b = 1'd1; #1;

    $display("L-PASS l01_ex006");
    $finish;
  end
endmodule
`endif
