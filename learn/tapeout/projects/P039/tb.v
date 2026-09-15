`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst,async_in;
  wire sync;
  dut dut(.clk(clk),.rst(rst),.async_in(async_in),.sync(sync));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; async_in=0; @(posedge clk); rst=0; async_in=1; @(posedge clk); @(posedge clk); @(negedge clk); if(sync!==1) $fatal;

    $display("PASS P039");
    $finish;
  end
endmodule
