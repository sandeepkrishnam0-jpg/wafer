`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst,se,d,si;
  wire q;
  dut dut(.clk(clk),.rst(rst),.se(se),.d(d),.si(si),.q(q));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; se=0; d=1; si=0; @(posedge clk); rst=0; @(posedge clk); @(negedge clk); if(q!==1) $fatal;

    $display("PASS P064");
    $finish;
  end
endmodule
