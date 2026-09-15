`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst,din;
  wire hit;
  dut dut(.clk(clk),.rst(rst),.din(din),.hit(hit));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; din=0; @(posedge clk); rst=0;
    din=1; @(posedge clk); din=0; @(posedge clk); din=1; @(posedge clk); @(negedge clk); if(hit!==1) $fatal;

    $display("PASS P030");
    $finish;
  end
endmodule
