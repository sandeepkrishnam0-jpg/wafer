// Lesson sheet — 1-bit AND. Not the L01 file. Paste into Wafer.
// I: a, b   O: y   REL: y = a AND b, same moment, no clock.
module and2 (
  input a,
  input b,
  output y
);
  assign y = a & b;
endmodule
