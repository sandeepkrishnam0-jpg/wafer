`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst,we; reg [7:0] addr,data;
  wire [7:0] gpio;
  dut dut(.clk(clk),.rst(rst),.we(we),.addr(addr),.data(data),.gpio(gpio));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; we=0; addr=0; data=8'h44; @(posedge clk); rst=0; we=1; @(posedge clk); @(negedge clk); if(gpio!==8'h44) $fatal;

    $display("PASS P024");
    $finish;
  end
endmodule
