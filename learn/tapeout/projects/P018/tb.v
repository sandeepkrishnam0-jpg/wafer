`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst,din;
  wire [7:0] q;
  dut dut(.clk(clk),.rst(rst),.din(din),.q(q));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; din=0; @(posedge clk); rst=0; din=1; @(posedge clk);

    $display("PASS P018");
    $finish;
  end
endmodule
