`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst,we;
  wire timeout;
  dut dut(.clk(clk),.rst(rst),.we(we),.timeout(timeout));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; we=0; @(posedge clk); rst=0; we=1; repeat(8) @(posedge clk); @(negedge clk); if(timeout!==1) $fatal;

    $display("PASS P066");
    $finish;
  end
endmodule
