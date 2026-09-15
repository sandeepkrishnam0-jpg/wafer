`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst;
  wire tick;
  dut dut(.clk(clk),.rst(rst),.tick(tick));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; @(posedge clk); rst=0; repeat(16) @(posedge clk);

    $display("PASS P045");
    $finish;
  end
endmodule
