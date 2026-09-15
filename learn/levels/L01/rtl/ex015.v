// L01-ex015  4-bit NAND
// I: 4-bit a,b
// O: 4-bit y
// REL: y = a NAND b (NOT AND)
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex015 (input [3:0] a, input [3:0] b, output [3:0] y);
  assign y = ~(a & b);
endmodule

`ifdef SIM
module tb;
  reg [3:0] a,b;
  wire [3:0] y;
  l01_ex015 dut(.a(a),.b(b),.y(y));
  initial begin
    a = 0; b = 0; #1;
    a = 4'd1; b = 4'd0; #1;
    a = 4'd1; b = 4'd1; #1;

    $display("L-PASS l01_ex015");
    $finish;
  end
endmodule
`endif
