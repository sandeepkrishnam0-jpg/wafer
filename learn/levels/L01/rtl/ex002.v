// L01-ex002  1-bit OR
// I: 1-bit a,b
// O: 1-bit y
// REL: y = a OR b (1 if either 1)
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex002 (input a, input b, output y);
  assign y = a | b;
endmodule

`ifdef SIM
module tb;
  reg a,b;
  wire y;
  l01_ex002 dut(.a(a),.b(b),.y(y));
  initial begin
    a = 0; b = 0; #1;
    a = 1'd1; b = 1'd0; #1;
    a = 1'd1; b = 1'd1; #1;

    $display("L-PASS l01_ex002");
    $finish;
  end
endmodule
`endif
