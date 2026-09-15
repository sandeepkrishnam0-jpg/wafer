`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst,async_in;
  wire q;
  dut dut(.clk(clk),.rst(rst),.async_in(async_in),.q(q));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; async_in=0; @(posedge clk); rst=0; async_in=1; @(posedge clk); @(negedge clk); if(q!==1) $fatal;

    $display("PASS P077");
    $finish;
  end
endmodule
