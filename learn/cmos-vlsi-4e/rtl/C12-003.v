// C12-003  4x8 register file
// I: clk, we, wa[1:0], ra[1:0], wd[7:0]
// O: rd[7:0]
// REL: sync write port, combo read port
module cmos_c12_003 (input clk, input we, input [1:0] wa, input [1:0] ra, input [7:0] wd, output [7:0] rd);
  reg [7:0] rf [0:3];
  assign rd = rf[ra];
  always @(posedge clk) if (we) rf[wa] <= wd;
endmodule
