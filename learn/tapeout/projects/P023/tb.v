`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst,we; reg [7:0] wdata;
  wire [7:0] gpio;
  dut dut(.clk(clk),.rst(rst),.we(we),.wdata(wdata),.gpio(gpio));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; we=0; wdata=8'hA5; @(posedge clk); rst=0; we=1; @(posedge clk); @(negedge clk); if(gpio!==8'hA5) $fatal;

    $display("PASS P023");
    $finish;
  end
endmodule
