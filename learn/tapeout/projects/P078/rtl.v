module dut (input clk, input rst, input tx_i, output reg tx_o);
  always @(posedge clk) if (rst) tx_o<=1'b1; else tx_o<=tx_i;
endmodule
