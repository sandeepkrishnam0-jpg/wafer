`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst_n_async;
  wire rst_n_sync;
  dut dut(.clk(clk),.rst_n_async(rst_n_async),.rst_n_sync(rst_n_sync));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst_n_async=0; repeat(2) @(posedge clk); rst_n_async=1; @(posedge clk); @(posedge clk); @(negedge clk); if(rst_n_sync!==1) $fatal;

    $display("PASS P040");
    $finish;
  end
endmodule
