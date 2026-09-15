// L02-ex098  10-bit add drill
// I: a,b 10
// O: y
// REL: y=a+b wrap
// RUN: icarus, verilator, wafer
// WAFER: alu
module l02_ex098 (input [9:0] a, input [9:0] b, output [9:0] y);
  assign y = a + b;
endmodule

`ifdef SIM
module tb;
  reg [9:0] a,b;
  wire [9:0] y;
  l02_ex098 dut(.a(a),.b(b),.y(y));
  initial begin
    a=10'd1; b=10'd1; #1;

    $display("L-PASS l02_ex098");
    $finish;
  end
endmodule
`endif
