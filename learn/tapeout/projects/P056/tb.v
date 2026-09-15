`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst,set,clr; reg [1:0] idx;
  wire [3:0] busy;
  dut dut(.clk(clk),.rst(rst),.set(set),.clr(clr),.idx(idx),.busy(busy));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; set=0; clr=0; idx=2'd1; @(posedge clk); rst=0; set=1; @(posedge clk); set=0; @(negedge clk); if(busy[1]!==1) $fatal;

    $display("PASS P056");
    $finish;
  end
endmodule
