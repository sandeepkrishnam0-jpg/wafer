`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst;
  wire ready;
  dut dut(.clk(clk),.rst(rst),.ready(ready));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; @(posedge clk); rst=0; repeat(8) @(posedge clk); @(negedge clk); if(ready!==1) $fatal;

    $display("PASS P089");
    $finish;
  end
endmodule
