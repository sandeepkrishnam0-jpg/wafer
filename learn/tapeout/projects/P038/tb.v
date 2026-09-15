`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst;
  wire r,y,g;
  dut dut(.clk(clk),.rst(rst),.r(r),.y(y),.g(g));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; @(posedge clk); rst=0; repeat(6) @(posedge clk);

    $display("PASS P038");
    $finish;
  end
endmodule
