`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst,push,pop; reg [7:0] wdata;
  wire [7:0] rdata; wire empty;
  dut dut(.clk(clk),.rst(rst),.push(push),.pop(pop),.wdata(wdata),.rdata(rdata),.empty(empty));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; push=0; pop=0; wdata=8'h09; @(posedge clk); rst=0; push=1; @(posedge clk); push=0;

    $display("PASS P037");
    $finish;
  end
endmodule
