// C09-002  NOR2
// I: a, b
// O: y
// REL: y = ~(a | b)
module cmos_c09_002 (input a, input b, output y);
  assign y = ~(a | b);
endmodule
