// C09-005  2:1 mux
// I: sel, d0, d1
// O: y
// REL: y = sel ? d1 : d0
module cmos_c09_005 (input sel, input d0, input d1, output y);
  assign y = sel ? d1 : d0;
endmodule
