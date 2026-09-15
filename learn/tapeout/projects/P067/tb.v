`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst; reg [3:0] irq_in,mask,ack;
  wire irq_out; wire [3:0] pend;
  dut dut(.clk(clk),.rst(rst),.irq_in(irq_in),.mask(mask),.ack(ack),.irq_out(irq_out),.pend(pend));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; irq_in=0; mask=0; ack=0; @(posedge clk); rst=0; irq_in=4'b0001; @(posedge clk); irq_in=0; @(negedge clk); if(irq_out!==1) $fatal;

    $display("PASS P067");
    $finish;
  end
endmodule
