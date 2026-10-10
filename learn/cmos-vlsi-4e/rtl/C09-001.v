// C09-001  NAND2
// I: a, b
// O: y
// REL: y = ~(a & b)
module cmos_c09_001 (input a, input b, output y);
  assign y = ~(a & b);
endmodule
