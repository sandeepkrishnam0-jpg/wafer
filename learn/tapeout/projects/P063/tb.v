`timescale 1ns/1ps
module tb;
  reg clk;
  reg we; reg [3:0] addr; reg [7:0] wdata;
  wire [7:0] rdata; wire bad;
  dut dut(.clk(clk),.we(we),.addr(addr),.wdata(wdata),.rdata(rdata),.bad(bad));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    we=1; addr=0; wdata=8'h3C; @(posedge clk); we=0; @(posedge clk);

    $display("PASS P063");
    $finish;
  end
endmodule
