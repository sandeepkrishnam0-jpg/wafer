// L01-ex062  Carry-less AND-OR tree
// I: a,b,c,d
// O: y
// REL: y=(a&b)|(c&d)
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Combinational gate/mux/adder bit: `assign` is a continuous Boolean, synthesized to LUT/gate, not a flop.
// CLK: No clock. `y` tracks inputs in the same timestep (Icarus #1 delay is only TB spacing; Wafer combo settle).
// FAIL: X in → X out; two drivers on `y`; expecting `y` to hold after inputs change; mux select glitch if used as a clock.
// DEBUG: Truth-table two vectors. Wafer ALU lab. GTKWave: a,b,y should be simultaneous.
module l01_ex062 (input a, input b, input c, input d, output y);
  assign y = (a & b) | (c & d);
endmodule

`ifdef SIM
module tb;
  reg a,b,c,d;
  wire y;
  l01_ex062 dut(.a(a),.b(b),.c(c),.d(d),.y(y));
  initial begin
    a=1;b=0;c=1;d=1; #1; if(y!==1) $fatal;

    $display("L-PASS l01_ex062");
    $finish;
  end
endmodule
`endif
