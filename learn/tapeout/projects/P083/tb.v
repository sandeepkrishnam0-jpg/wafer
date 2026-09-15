`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst,halt_req;
  wire halted;
  dut dut(.clk(clk),.rst(rst),.halt_req(halt_req),.halted(halted));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; halt_req=0; @(posedge clk); rst=0; halt_req=1; @(posedge clk); @(negedge clk); if(halted!==1) $fatal;

    $display("PASS P083");
    $finish;
  end
endmodule
