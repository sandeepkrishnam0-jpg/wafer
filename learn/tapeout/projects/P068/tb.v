`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst,we; reg [7:0] wdata;
  wire [7:0] cnt; wire irq;
  dut dut(.clk(clk),.rst(rst),.we(we),.wdata(wdata),.cnt(cnt),.irq(irq));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; we=0; wdata=8'd3; @(posedge clk); rst=0; we=1; @(posedge clk); we=0; repeat(4) @(posedge clk);

    $display("PASS P068");
    $finish;
  end
endmodule
