`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst,d;
  wire pulse;
  dut dut(.clk(clk),.rst(rst),.d(d),.pulse(pulse));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; d=0; @(posedge clk); rst=0; d=1; @(posedge clk); @(negedge clk); if(pulse!==1) $fatal;
    @(posedge clk); @(negedge clk); if(pulse!==0) $fatal;

    $display("PASS P091");
    $finish;
  end
endmodule
