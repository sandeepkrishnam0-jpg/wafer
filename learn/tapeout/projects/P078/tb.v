`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst,tx_i;
  wire tx_o;
  dut dut(.clk(clk),.rst(rst),.tx_i(tx_i),.tx_o(tx_o));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; tx_i=0; @(posedge clk); rst=0; tx_i=0; @(posedge clk); @(negedge clk); if(tx_o!==0) $fatal;

    $display("PASS P078");
    $finish;
  end
endmodule
