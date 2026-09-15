`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst,tms;
  wire [1:0] state; wire tdo;
  dut dut(.clk(clk),.rst(rst),.tms(tms),.state(state),.tdo(tdo));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; tms=1; @(posedge clk); rst=0; tms=0; @(posedge clk); @(negedge clk); if(state!==2'd1) $fatal;

    $display("PASS P098");
    $finish;
  end
endmodule
