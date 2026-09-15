`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst; reg [7:0] din;
  wire [7:0] dout;
  dut dut(.clk(clk),.rst(rst),.din(din),.dout(dout));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; din=8'h5A; @(posedge clk); rst=0; din=8'h5A; repeat(3) @(posedge clk); @(negedge clk); if(dout!==8'h5A) $fatal;

    $display("PASS P054");
    $finish;
  end
endmodule
