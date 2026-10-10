// C11-001  8-bit adder
// I: a[7:0], b[7:0]
// O: sum[7:0], cout
// REL: {cout,sum}=a+b
module cmos_c11_001 (input [7:0] a, input [7:0] b, output [7:0] sum, output cout);
  assign {cout, sum} = a + b;
endmodule
