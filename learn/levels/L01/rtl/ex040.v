// L01-ex040  OAI21
// I: a,b,c
// O: y
// REL: y = ~((a|b)&c)
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Combinational gate/mux/adder bit: `assign` is a continuous Boolean, synthesized to LUT/gate, not a flop.
// CLK: No clock. `y` tracks inputs in the same timestep (Icarus #1 delay is only TB spacing; Wafer combo settle).
// FAIL: X in → X out; two drivers on `y`; expecting `y` to hold after inputs change; mux select glitch if used as a clock.
// DEBUG: Truth-table two vectors. Wafer ALU lab. GTKWave: a,b,y should be simultaneous.
module l01_ex040 (input a, input b, input c, output y);
  assign y = ~((a | b) & c);
endmodule

`ifdef SIM
module tb;
  reg a,b,c;
  wire y;
  l01_ex040 dut(.a(a),.b(b),.c(c),.y(y));
  initial begin
    a=0;b=0;c=1; #1; if(y!==1) $fatal;

    $display("L-PASS l01_ex040");
    $finish;
  end
endmodule
`endif
