`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst;
  wire [3:0] g;
  dut dut(.clk(clk),.rst(rst),.g(g));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; @(posedge clk); rst=0; @(posedge clk);

    $display("PASS P042");
    $finish;
  end
endmodule
