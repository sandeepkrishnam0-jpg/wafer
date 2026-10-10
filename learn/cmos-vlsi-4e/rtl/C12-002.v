// C12-002  16x8 RAM
// I: clk, we, addr[3:0], din[7:0]
// O: dout[7:0]
// REL: sync write, combo read of mem[addr]
module cmos_c12_002 (input clk, input we, input [3:0] addr, input [7:0] din, output [7:0] dout);
  reg [7:0] mem [0:15];
  assign dout = mem[addr];
  always @(posedge clk) if (we) mem[addr] <= din;
endmodule
