// L01-ex063  XNOR equality 1-bit
// I: a,b
// O: eq
// REL: eq = ~(a^b)  same as a==b
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Combinational gate/mux/adder bit: `assign` is a continuous Boolean, synthesized to LUT/gate, not a flop.
// CLK: No clock. `y` tracks inputs in the same timestep (Icarus #1 delay is only TB spacing; Wafer combo settle).
// FAIL: X in → X out; two drivers on `y`; expecting `y` to hold after inputs change; mux select glitch if used as a clock.
// DEBUG: Truth-table two vectors. Wafer ALU lab. GTKWave: a,b,y should be simultaneous.
module l01_ex063 (input a, input b, output eq);
  assign eq = ~(a ^ b);
endmodule

`ifdef SIM
module tb;
  reg a,b;
  wire eq;
  l01_ex063 dut(.a(a),.b(b),.eq(eq));
  initial begin
    a=1;b=1; #1; if(eq!==1) $fatal;

    $display("L-PASS l01_ex063");
    $finish;
  end
endmodule
`endif
