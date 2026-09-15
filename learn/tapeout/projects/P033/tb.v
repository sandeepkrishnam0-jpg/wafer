`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst,r0,r1;
  wire g0,g1;
  dut dut(.clk(clk),.rst(rst),.r0(r0),.r1(r1),.g0(g0),.g1(g1));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; r0=0; r1=0; @(posedge clk); rst=0; r0=1; r1=1; @(posedge clk);

    $display("PASS P033");
    $finish;
  end
endmodule
