`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst,iso,d;
  wire q;
  dut dut(.clk(clk),.rst(rst),.iso(iso),.d(d),.q(q));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; iso=0; d=1; @(posedge clk); rst=0; @(posedge clk); @(negedge clk); if(q!==1) $fatal;
    iso=1; #1; if(q!==0) $fatal;

    $display("PASS P097");
    $finish;
  end
endmodule
