`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst; reg signed [7:0] a,w;
  wire signed [19:0] p;
  dut dut(.clk(clk),.rst(rst),.a(a),.w(w),.p(p));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; a=2; w=3; @(posedge clk); rst=0; @(posedge clk); @(negedge clk); if(p!==20'sd6) $fatal;

    $display("PASS P061");
    $finish;
  end
endmodule
