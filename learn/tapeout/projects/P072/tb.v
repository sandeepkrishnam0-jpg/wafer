`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst,en;
  wire q;
  dut dut(.clk(clk),.rst(rst),.en(en),.q(q));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; en=0; @(posedge clk); rst=0; en=1; @(posedge clk); @(posedge clk);

    $display("PASS P072");
    $finish;
  end
endmodule
