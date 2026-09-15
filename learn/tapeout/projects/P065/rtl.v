module dut (input clk, input rst, input sel, output reg q_sel);
  always @(posedge clk) if (rst) q_sel<=0; else q_sel<=sel;
endmodule
