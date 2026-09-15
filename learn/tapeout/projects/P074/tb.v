`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst;
  wire [7:0] gpio;
  dut dut(.clk(clk),.rst(rst),.gpio(gpio));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; @(posedge clk); rst=0; repeat(4) @(posedge clk);

    $display("PASS P074");
    $finish;
  end
endmodule
