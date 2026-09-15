module dut (input clk, input we, input [3:0] addr, input [7:0] wdata, output [7:0] rdata, output bad);
  reg [8:0] mem [0:15];
  integer i; initial for(i=0;i<16;i=i+1) mem[i]=0;
  assign rdata = mem[addr][7:0];
  assign bad = mem[addr][8] != ^mem[addr][7:0];
  always @(posedge clk) if (we) mem[addr] <= {^wdata, wdata};
endmodule
