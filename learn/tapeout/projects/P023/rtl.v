module dut (input clk, input rst, input we, input [7:0] wdata, output reg [7:0] gpio);
  always @(posedge clk) if (rst) gpio<=0; else if (we) gpio<=wdata;
endmodule
