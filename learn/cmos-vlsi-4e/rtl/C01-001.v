// C01-001  CMOS inverter (logic)
// I: 1-bit a
// O: 1-bit y
// REL: y = NOT a
module cmos_c01_001 (input a, output y);
  assign y = ~a;
endmodule
