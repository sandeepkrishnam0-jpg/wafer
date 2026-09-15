module dut (input clk, input rst, input we, input [7:0] addr, input [7:0] data, output reg [7:0] gpio);
  always @(posedge clk) if (rst) gpio<=0; else if (we && addr==8'd0) gpio<=data;
endmodule
