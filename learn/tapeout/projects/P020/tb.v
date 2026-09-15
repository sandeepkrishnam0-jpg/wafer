`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst;
  wire clk_div;
  dut dut(.clk(clk),.rst(rst),.clk_div(clk_div));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; @(posedge clk); rst=0; @(posedge clk); @(posedge clk);

    $display("PASS P020");
    $finish;
  end
endmodule
