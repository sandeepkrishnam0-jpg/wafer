module dut (input clk, input en, output gclk);
  assign gclk = clk & en;
endmodule
