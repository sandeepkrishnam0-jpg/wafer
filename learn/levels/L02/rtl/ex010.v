// L02-ex010  8-bit bitwise AND
// I: a,b 8
// O: y
// REL: y=a&b
// RUN: icarus, verilator, wafer
// WAFER: alu
module l02_ex010 (input [7:0] a, input [7:0] b, output [7:0] y);
  assign y = a & b;
endmodule

`ifdef SIM
module tb;
  reg [7:0] a,b;
  wire [7:0] y;
  l02_ex010 dut(.a(a),.b(b),.y(y));
  initial begin
    a=8'd15; b=8'd1; #1;

    $display("L-PASS l02_ex010");
    $finish;
  end
endmodule
`endif
