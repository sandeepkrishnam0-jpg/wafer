module dut (input clk, input rst, output reg clk_div);
  always @(posedge clk) if (rst) clk_div<=0; else clk_div<=~clk_div;
endmodule
