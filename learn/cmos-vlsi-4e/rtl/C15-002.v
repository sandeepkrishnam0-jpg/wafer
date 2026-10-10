// C15-002  Parity check
// I: data[7:0], parity
// O: err
// REL: err = (^data) ^ parity
module cmos_c15_002 (input [7:0] data, input parity, output err);
  assign err = (^data) ^ parity;
endmodule
