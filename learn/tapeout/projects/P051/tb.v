`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst;
  wire [7:0] gpio; wire [1:0] pc;
  dut dut(.clk(clk),.rst(rst),.gpio(gpio),.pc(pc));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; @(posedge clk); rst=0; repeat(6) @(posedge clk); @(negedge clk); if(gpio!==8'd10) $fatal;

    $display("PASS P051");
    $finish;
  end
endmodule
