`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst; reg [3:0] oh;
  wire err;
  dut dut(.clk(clk),.rst(rst),.oh(oh),.err(err));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; oh=4'b0001; @(posedge clk); rst=0; oh=4'b0011; @(posedge clk); @(negedge clk); if(err!==1) $fatal;

    $display("PASS P081");
    $finish;
  end
endmodule
