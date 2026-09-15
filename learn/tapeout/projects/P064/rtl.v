module dut (input clk, input rst, input se, input d, input si, output reg q);
  always @(posedge clk) if (rst) q<=0; else q<= se ? si : d;
endmodule
