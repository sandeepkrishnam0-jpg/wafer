`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst,sel;
  wire q_sel;
  dut dut(.clk(clk),.rst(rst),.sel(sel),.q_sel(q_sel));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; sel=1; @(posedge clk); rst=0; @(posedge clk); @(negedge clk); if(q_sel!==1) $fatal;

    $display("PASS P065");
    $finish;
  end
endmodule
