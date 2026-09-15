// L03-ex015  PWM 8-bit comparator
// I: clk,rst, duty[7:0]
// O: pwm
// REL: pwm=1 while cnt<duty — analog-ish pin
// RUN: icarus, verilator, wafer
// WAFER: blink
module l03_ex015 (input clk, input rst, input [7:0] duty, output pwm);
  reg [7:0] cnt;
  assign pwm = (cnt < duty);
  always @(posedge clk) begin
    if (rst) cnt <= 8'd0;
    else cnt <= cnt + 8'd1;
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst; reg [7:0] duty;
  wire pwm;
  l03_ex015 dut(.clk(clk),.rst(rst),.duty(duty),.pwm(pwm));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; duty=8'd10; @(posedge clk); rst=0;
    @(posedge clk); @(negedge clk); if(pwm!==1) $fatal;

    $display("L-PASS l03_ex015");
    $finish;
  end
endmodule
`endif
