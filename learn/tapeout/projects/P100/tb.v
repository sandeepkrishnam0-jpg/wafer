`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst;
  wire [7:0] led,id; wire par;
  dut dut(.clk(clk),.rst(rst),.led(led),.id(id),.par(par));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; @(posedge clk); rst=0; repeat(4) @(posedge clk); @(negedge clk); if(id!==8'hA5) $fatal;

    $display("PASS P100");
    $finish;
  end
endmodule
