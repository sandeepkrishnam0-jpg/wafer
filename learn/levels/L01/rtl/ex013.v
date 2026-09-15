// L01-ex013  4-bit AND
// I: 4-bit a,b
// O: 4-bit y
// REL: y = a AND b (1 iff both 1)
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex013 (input [3:0] a, input [3:0] b, output [3:0] y);
  assign y = a & b;
endmodule

`ifdef SIM
module tb;
  reg [3:0] a,b;
  wire [3:0] y;
  l01_ex013 dut(.a(a),.b(b),.y(y));
  initial begin
    a = 0; b = 0; #1;
    a = 4'd1; b = 4'd0; #1;
    a = 4'd1; b = 4'd1; #1;

    $display("L-PASS l01_ex013");
    $finish;
  end
endmodule
`endif
