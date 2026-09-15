module dut (input clk, input we, input [2:0] wa, input [2:0] ra1, input [2:0] ra2,
   input [7:0] wd, output [7:0] rd1, output [7:0] rd2);
  reg [7:0] rf [0:7];
  integer i; initial for(i=0;i<8;i=i+1) rf[i]=0;
  assign rd1=rf[ra1]; assign rd2=rf[ra2];
  always @(posedge clk) if (we) rf[wa]<=wd;
endmodule
