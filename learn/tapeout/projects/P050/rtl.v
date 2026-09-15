module dut (input clk, input rst, input we, input [1:0] op, input [7:0] a, input [7:0] b, output reg [7:0] y);
  wire [7:0] r = (op==0)?(a+b):(op==1)?(a-b):(op==2)?(a&b):(a|b);
  always @(posedge clk) if (rst) y<=0; else if (we) y<=r;
endmodule
