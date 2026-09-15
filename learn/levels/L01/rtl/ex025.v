// L01-ex025  Inverter
// I: 1-bit a
// O: 1-bit y
// REL: y = ~a
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Combinational gate/mux/adder bit: `assign` is a continuous Boolean, synthesized to LUT/gate, not a flop.
// CLK: No clock. `y` tracks inputs in the same timestep (Icarus #1 delay is only TB spacing; Wafer combo settle).
// FAIL: X in → X out; two drivers on `y`; expecting `y` to hold after inputs change; mux select glitch if used as a clock.
// DEBUG: Truth-table two vectors. Wafer ALU lab. GTKWave: a,b,y should be simultaneous.
module l01_ex025 (input a, output y);
  assign y = ~a;
endmodule

`ifdef SIM
module tb;
  reg a;
  wire y;
  l01_ex025 dut(.a(a),.y(y));
  initial begin
    a = 0; #1; if(y!==1) $fatal; a=1; #1; if(y!==0) $fatal;

    $display("L-PASS l01_ex025");
    $finish;
  end
endmodule
`endif
