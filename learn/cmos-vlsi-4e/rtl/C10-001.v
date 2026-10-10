// C10-001  D flip-flop
// I: clk, d
// O: q
// REL: q <= d on posedge
module cmos_c10_001 (input clk, input d, output reg q);
  always @(posedge clk) q <= d;
endmodule
