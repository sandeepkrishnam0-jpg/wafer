module dut (input clk, input we, input [3:0] addr, input [7:0] wdata, output [7:0] rdata);
  reg [7:0] mem [0:15];
  integer i; initial for(i=0;i<16;i=i+1) mem[i]=0;
  assign rdata = mem[addr];
  always @(posedge clk) if (we) mem[addr]<=wdata;
endmodule
