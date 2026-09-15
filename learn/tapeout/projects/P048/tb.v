`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst,load; reg [3:0] tgt;
  wire [3:0] pc;
  dut dut(.clk(clk),.rst(rst),.load(load),.tgt(tgt),.pc(pc));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; load=0; tgt=0; @(posedge clk); rst=0; repeat(3) @(posedge clk); @(negedge clk); if(pc!==3) $fatal;

    $display("PASS P048");
    $finish;
  end
endmodule
