module dut (input clk, input rst, input signed [7:0] a, input signed [7:0] w, output reg signed [19:0] p);
  always @(posedge clk) if (rst) p<=0; else p<=p+(a*w);
endmodule
