module dut (input clk, input rst, input async_in, output reg q);
  always @(posedge clk) if (rst) q<=0; else q<=async_in;
endmodule
