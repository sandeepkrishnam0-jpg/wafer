// C11-003  Logical left shift by 1
// I: a[7:0]
// O: y[7:0]
// REL: y = {a[6:0], 1'b0}
module cmos_c11_003 (input [7:0] a, output [7:0] y);
  assign y = {a[6:0], 1'b0};
endmodule
