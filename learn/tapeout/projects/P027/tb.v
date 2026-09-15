`timescale 1ns/1ps
module tb;
  reg clk;
  reg we; reg [3:0] addr; reg [7:0] wdata;
  wire [7:0] rdata;
  dut dut(.clk(clk),.we(we),.addr(addr),.wdata(wdata),.rdata(rdata));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    we=1; addr=4'd3; wdata=8'hA5; @(posedge clk); we=0; @(posedge clk); @(negedge clk); if(rdata!==8'hA5) $fatal;

    $display("PASS P027");
    $finish;
  end
endmodule
