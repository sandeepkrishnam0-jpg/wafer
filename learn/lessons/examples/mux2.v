// Lesson sheet — 2:1 mux. The ALU lab is the larger case mux. This file is separate.
// I: s, d0, d1   O: y   REL: y = d1 if s else d0.
module mux2 (
  input s,
  input d0,
  input d1,
  output y
);
  assign y = s ? d1 : d0;
endmodule
