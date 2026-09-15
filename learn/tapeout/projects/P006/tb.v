`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst,d;
  wire q;
  dut dut(.clk(clk),.rst(rst),.d(d),.q(q));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; d=1; @(posedge clk); @(posedge clk);
    rst=0; d=1; @(posedge clk); @(negedge clk); if(q!==1) $fatal;

    $display("PASS P006");
    $finish;
  end
endmodule
