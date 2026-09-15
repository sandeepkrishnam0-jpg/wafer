module dut (input clk, input rst, input [3:0] oh, output reg err);
  wire one = (oh!=0) && ((oh & (oh-4'd1))==0);
  always @(posedge clk) if (rst) err<=0; else err<=~one;
endmodule
