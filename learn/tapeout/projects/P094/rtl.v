module dut (input clk, input rst, input oe, input drv, inout pad, output reg sample);
  assign pad = oe ? drv : 1'bz;
  always @(posedge clk) if (rst) sample<=0; else sample<=pad;
endmodule
