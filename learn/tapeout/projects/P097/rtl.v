module dut (input clk, input rst, input iso, input d, output q);
  reg f;
  assign q = iso ? 1'b0 : f;
  always @(posedge clk) if (rst) f<=0; else f<=d;
endmodule
