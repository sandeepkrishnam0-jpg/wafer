// L01-ex008  2-bit OR
// I: 2-bit a,b
// O: 2-bit y
// REL: y = a OR b (1 if either 1)
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex008 (input [1:0] a, input [1:0] b, output [1:0] y);
  assign y = a | b;
endmodule

`ifdef SIM
module tb;
  reg [1:0] a,b;
  wire [1:0] y;
  l01_ex008 dut(.a(a),.b(b),.y(y));
  initial begin
    a = 0; b = 0; #1;
    a = 2'd1; b = 2'd0; #1;
    a = 2'd1; b = 2'd1; #1;

    $display("L-PASS l01_ex008");
    $finish;
  end
endmodule
`endif
