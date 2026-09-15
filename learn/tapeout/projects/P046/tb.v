`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst,we; reg [7:0] wdata;
  wire start; wire [7:0] data;
  dut dut(.clk(clk),.rst(rst),.we(we),.wdata(wdata),.start(start),.data(data));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; we=0; wdata=8'h48; @(posedge clk); rst=0; we=1; @(posedge clk); @(negedge clk); if(data!==8'h48||start!==1) $fatal;

    $display("PASS P046");
    $finish;
  end
endmodule
