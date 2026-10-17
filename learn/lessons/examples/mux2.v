// Sit with this. If s is 1, y copies d1. If s is 0, y copies d0.
// The ALU lab is the bigger case mux. Do not edit the ALU. This sheet is separate.
module mux2 (
  input s,
  input d0,
  input d1,
  output y
);
  assign y = s ? d1 : d0;
endmodule
