`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst,en,d;
  wire q;
  dut dut(.clk(clk),.rst(rst),.en(en),.d(d),.q(q));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; en=0; d=1; @(posedge clk); rst=0;
    en=1; @(posedge clk); @(negedge clk); if(q!==1) $fatal;

    $display("PASS P008");
    $finish;
  end
endmodule
