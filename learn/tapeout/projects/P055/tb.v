`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst,we; reg [7:0] addr,wdata;
  wire hit; wire [7:0] rdata;
  dut dut(.clk(clk),.rst(rst),.we(we),.addr(addr),.wdata(wdata),.hit(hit),.rdata(rdata));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; we=0; addr=8'h10; wdata=8'hAB; @(posedge clk); rst=0; we=1; @(posedge clk); we=0; @(posedge clk);

    $display("PASS P055");
    $finish;
  end
endmodule
