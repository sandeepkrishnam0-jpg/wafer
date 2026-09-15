// L01-ex084  Wired AND of 4 flags
// I: f0,f1,f2,f3
// O: all_ok
// REL: all_ok = AND of flags (status tree)
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Combinational gate/mux/adder bit: `assign` is a continuous Boolean, synthesized to LUT/gate, not a flop.
// CLK: No clock. `y` tracks inputs in the same timestep (Icarus #1 delay is only TB spacing; Wafer combo settle).
// FAIL: X in → X out; two drivers on `y`; expecting `y` to hold after inputs change; mux select glitch if used as a clock.
// DEBUG: Truth-table two vectors. Wafer ALU lab. GTKWave: a,b,y should be simultaneous.
module l01_ex084 (input f0, input f1, input f2, input f3, output all_ok);
  assign all_ok = f0 & f1 & f2 & f3;
endmodule

`ifdef SIM
module tb;
  reg f0,f1,f2,f3;
  wire all_ok;
  l01_ex084 dut(.f0(f0),.f1(f1),.f2(f2),.f3(f3),.all_ok(all_ok));
  initial begin
    f0=1;f1=1;f2=1;f3=0; #1; if(all_ok!==0) $fatal;

    $display("L-PASS l01_ex084");
    $finish;
  end
endmodule
`endif
