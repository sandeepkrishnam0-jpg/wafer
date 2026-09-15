`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst;
  wire [3:0] q;
  dut dut(.clk(clk),.rst(rst),.q(q));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; @(posedge clk); rst=0; repeat(10) @(posedge clk); @(negedge clk); if(q!==0) $fatal;

    $display("PASS P016");
    $finish;
  end
endmodule
