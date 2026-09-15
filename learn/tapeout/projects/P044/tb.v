`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst,kick;
  wire bite;
  dut dut(.clk(clk),.rst(rst),.kick(kick),.bite(bite));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; kick=0; @(posedge clk); rst=0; repeat(16) @(posedge clk); @(negedge clk); if(bite!==1) $fatal;

    $display("PASS P044");
    $finish;
  end
endmodule
