`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst,load; reg [7:0] p;
  wire s;
  dut dut(.clk(clk),.rst(rst),.load(load),.p(p),.s(s));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; load=0; p=8'hA5; @(posedge clk); rst=0; load=1; @(posedge clk); load=0; @(negedge clk); if(s!==1) $fatal;

    $display("PASS P017");
    $finish;
  end
endmodule
