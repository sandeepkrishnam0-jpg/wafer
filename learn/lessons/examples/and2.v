// Sit with this. y is 1 only when a and b are both 1. Same moment. No clock.
// I: a, b   O: y   This is not the L01 file and not the ALU. Paste it if you want a blank sheet.
module and2 (
  input a,
  input b,
  output y
);
  assign y = a & b;
endmodule
