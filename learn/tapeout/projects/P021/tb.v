`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst,start; reg [7:0] data;
  wire tx,busy;
  dut dut(.clk(clk),.rst(rst),.start(start),.data(data),.tx(tx),.busy(busy));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; start=0; data=8'h41; @(posedge clk); rst=0;
    start=1; @(posedge clk); start=0; @(negedge clk); if(tx!==0) $fatal;

    $display("PASS P021");
    $finish;
  end
endmodule
