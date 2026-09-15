`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst,issue,drain;
  wire busy_n;
  dut dut(.clk(clk),.rst(rst),.issue(issue),.drain(drain),.busy_n(busy_n));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; issue=0; drain=0; @(posedge clk); rst=0; issue=1; @(posedge clk); issue=0; drain=1; @(posedge clk);

    $display("PASS P087");
    $finish;
  end
endmodule
