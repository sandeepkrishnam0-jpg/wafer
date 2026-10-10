// C09-008  Majority of 3
// I: a, b, c
// O: y
// REL: y = 1 if at least two inputs are 1
module cmos_c09_008 (input a, input b, input c, output y);
  assign y = (a & b) | (b & c) | (a & c);
endmodule
