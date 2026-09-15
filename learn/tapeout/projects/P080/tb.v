`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst,noisy;
  wire clean;
  dut dut(.clk(clk),.rst(rst),.noisy(noisy),.clean(clean));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; noisy=0; @(posedge clk); rst=0; noisy=1; @(posedge clk); @(posedge clk); @(negedge clk); if(clean!==1) $fatal;

    $display("PASS P080");
    $finish;
  end
endmodule
