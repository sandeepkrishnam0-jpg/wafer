// L01-ex065  Inverter chain 3 (combo delay teaching)
// I: a
// O: y
// REL: y=~a still (odd inversions)
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Combinational gate/mux/adder bit: `assign` is a continuous Boolean, synthesized to LUT/gate, not a flop.
// CLK: No clock. `y` tracks inputs in the same timestep (Icarus #1 delay is only TB spacing; Wafer combo settle).
// FAIL: X in → X out; two drivers on `y`; expecting `y` to hold after inputs change; mux select glitch if used as a clock.
// DEBUG: Truth-table two vectors. Wafer ALU lab. GTKWave: a,b,y should be simultaneous.
module l01_ex065 (input a, output y);
  wire n1, n2;
  assign n1 = ~a;
  assign n2 = ~n1;
  assign y  = ~n2;
endmodule

`ifdef SIM
module tb;
  reg a;
  wire y;
  l01_ex065 dut(.a(a),.y(y));
  initial begin
    a=0; #1; if(y!==1) $fatal;

    $display("L-PASS l01_ex065");
    $finish;
  end
endmodule
`endif
