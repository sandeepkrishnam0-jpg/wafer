// C09-007  4-bit ripple sum
// I: a[3:0], b[3:0]
// O: sum[3:0], cout
// REL: {cout,sum} = a+b
module cmos_c09_007 (input [3:0] a, input [3:0] b, output [3:0] sum, output cout);
  assign {cout, sum} = a + b;
endmodule
