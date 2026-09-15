`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst,oe,drv,pad_drv;
  wire pad; wire sample; assign pad = oe ? 1'bz : pad_drv;
  dut dut(.clk(clk),.rst(rst),.oe(oe),.drv(drv),.pad(pad),.sample(sample));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; oe=0; drv=0; pad_drv=0; @(posedge clk); rst=0;
    oe=1; drv=1; @(posedge clk); @(negedge clk); if(pad!==1) $fatal;
    oe=0; pad_drv=1'b0; @(posedge clk); @(negedge clk); if(sample!==0) $fatal;

    $display("PASS P094");
    $finish;
  end
endmodule
