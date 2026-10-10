// C09-009  Even parity of 4
// I: d[3:0]
// O: p
// REL: p = d[3]^d[2]^d[1]^d[0]
module cmos_c09_009 (input [3:0] d, output p);
  assign p = ^d;
endmodule
