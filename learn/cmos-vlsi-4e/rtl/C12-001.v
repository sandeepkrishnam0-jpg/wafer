// C12-001  16x8 ROM
// I: addr[3:0]
// O: dout[7:0]
// REL: dout = addr * 3 (constant table)
module cmos_c12_001 (input [3:0] addr, output [7:0] dout);
  assign dout = {4'b0, addr} * 8'd3;
endmodule
