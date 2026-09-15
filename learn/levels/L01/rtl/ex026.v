// L01-ex026  Buffer / identity
// I: 1-bit a
// O: 1-bit y
// REL: y = a (drive strength unchanged in RTL)
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Combinational gate/mux/adder bit: `assign` is a continuous Boolean, synthesized to LUT/gate, not a flop.
// CLK: No clock. `y` tracks inputs in the same timestep (Icarus #1 delay is only TB spacing; Wafer combo settle).
// FAIL: X in → X out; two drivers on `y`; expecting `y` to hold after inputs change; mux select glitch if used as a clock.
// DEBUG: Truth-table two vectors. Wafer ALU lab. GTKWave: a,b,y should be simultaneous.
module l01_ex026 (input a, output y);
  assign y = a;
endmodule

`ifdef SIM
module tb;
  reg a;
  wire y;
  l01_ex026 dut(.a(a),.y(y));
  initial begin
    a = 1; #1; if(y!==1) $fatal;

    $display("L-PASS l01_ex026");
    $finish;
  end
endmodule
`endif
