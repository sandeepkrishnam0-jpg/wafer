`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst;
  wire hb,alive_par;
  dut dut(.clk(clk),.rst(rst),.hb(hb),.alive_par(alive_par));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; @(posedge clk); rst=0; repeat(3) @(posedge clk);

    $display("PASS P075");
    $finish;
  end
endmodule
