`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst; reg [7:0] duty;
  wire pwm;
  dut dut(.clk(clk),.rst(rst),.duty(duty),.pwm(pwm));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; duty=8'd10; @(posedge clk); rst=0; @(posedge clk);
    @(negedge clk); if(pwm!==1) $fatal;

    $display("PASS P009");
    $finish;
  end
endmodule
