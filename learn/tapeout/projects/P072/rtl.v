module dut (input clk, input rst, input en, output reg q);
  always @(posedge clk) if (rst) q<=0; else if (en) q<=~q;
endmodule
