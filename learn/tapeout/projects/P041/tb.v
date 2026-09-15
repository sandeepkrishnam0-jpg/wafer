`timescale 1ns/1ps
module tb;
  reg clk,en;
  wire gclk;
  dut dut(.clk(clk),.en(en),.gclk(gclk));
  initial begin
    clk=1; en=0; #1; if(gclk!==0) $fatal; en=1; #1; if(gclk!==1) $fatal;

    $display("PASS P041");
    $finish;
  end
endmodule
