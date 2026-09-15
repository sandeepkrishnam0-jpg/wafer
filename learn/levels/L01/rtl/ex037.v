// L01-ex037  Half subtractor
// I: a,b
// O: diff, borrow
// REL: diff=a^b, borrow=~a&b
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Combinational gate/mux/adder bit: `assign` is a continuous Boolean, synthesized to LUT/gate, not a flop.
// CLK: No clock. `y` tracks inputs in the same timestep (Icarus #1 delay is only TB spacing; Wafer combo settle).
// FAIL: X in → X out; two drivers on `y`; expecting `y` to hold after inputs change; mux select glitch if used as a clock.
// DEBUG: Truth-table two vectors. Wafer ALU lab. GTKWave: a,b,y should be simultaneous.
module l01_ex037 (input a, input b, output diff, output borrow);
  assign diff = a ^ b;
  assign borrow = ~a & b;
endmodule

`ifdef SIM
module tb;
  reg a,b;
  wire diff,borrow;
  l01_ex037 dut(.a(a),.b(b),.diff(diff),.borrow(borrow));
  initial begin
    a=0;b=1; #1; if(diff!==1||borrow!==1) $fatal;

    $display("L-PASS l01_ex037");
    $finish;
  end
endmodule
`endif
