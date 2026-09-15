`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst;
  wire [7:0] led;
  dut dut(.clk(clk),.rst(rst),.led(led));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; @(posedge clk); rst=0; repeat(5) @(posedge clk);
    @(negedge clk); if(led<8'd4) $fatal;

    $display("PASS P007");
    $finish;
  end
endmodule
