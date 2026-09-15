`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst,d;
  wire q,mismatch;
  dut dut(.clk(clk),.rst(rst),.d(d),.q(q),.mismatch(mismatch));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; d=1; @(posedge clk); rst=0; @(posedge clk); @(negedge clk); if(q!==1||mismatch!==0) $fatal;

    $display("PASS P090");
    $finish;
  end
endmodule
