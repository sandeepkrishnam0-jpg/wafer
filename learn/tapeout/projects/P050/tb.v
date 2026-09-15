`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst,we; reg [1:0] op; reg [7:0] a,b;
  wire [7:0] y;
  dut dut(.clk(clk),.rst(rst),.we(we),.op(op),.a(a),.b(b),.y(y));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; we=0; op=0; a=8'd2; b=8'd3; @(posedge clk); rst=0; we=1; @(posedge clk); @(negedge clk); if(y!==5) $fatal;

    $display("PASS P050");
    $finish;
  end
endmodule
