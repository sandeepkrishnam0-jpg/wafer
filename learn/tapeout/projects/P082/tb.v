`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst,nmi,ack;
  wire pending;
  dut dut(.clk(clk),.rst(rst),.nmi(nmi),.ack(ack),.pending(pending));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; nmi=0; ack=0; @(posedge clk); rst=0; nmi=1; @(posedge clk); nmi=0; @(negedge clk); if(pending!==1) $fatal;

    $display("PASS P082");
    $finish;
  end
endmodule
