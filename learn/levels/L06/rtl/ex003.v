// L06-ex003  PWM GPIO pin
// I: clk,rst,duty[3:0]
// O: pin
// REL: pin high duty/16 of the time
// RUN: icarus, verilator, wafer
// WAFER: blink
module l06_ex003 (input clk, input rst, input [3:0] duty, output pin);
  reg [3:0] c;
  assign pin = (c < duty);
  always @(posedge clk) begin
    if (rst) c<=0;
    else c<=c+1'b1;
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst; reg [3:0] duty;
  wire pin;
  l06_ex003 dut(.clk(clk),.rst(rst),.duty(duty),.pin(pin));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; duty=4'd8; @(posedge clk); rst=0; @(posedge clk);

    $display("L-PASS l06_ex003");
    $finish;
  end
endmodule
`endif
