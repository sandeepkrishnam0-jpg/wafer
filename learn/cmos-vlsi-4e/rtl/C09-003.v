// C09-003  AOI21
// I: a, b, c
// O: y
// REL: y = ~((a & b) | c)
module cmos_c09_003 (input a, input b, input c, output y);
  assign y = ~((a & b) | c);
endmodule
