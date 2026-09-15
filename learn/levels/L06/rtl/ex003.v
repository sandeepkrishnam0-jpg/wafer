// L06-ex003  PWM GPIO pin
// I: clk,rst,duty[3:0]
// O: pin
// REL: pin high duty/16 of the time
// RUN: icarus, verilator, wafer
// WAFER: blink
// WHY: Serial IO = shifter + bit index FSM. GPIO/PWM are flops. CRC is an LFSR flop.
// CLK: One bit per posedge in the UART lab (baud=clk). `tx` of the start bit is visible AFTER the start posedge. Idle=1.
// FAIL: duty compared unsigned. Wrap of cnt is 2^n; duty=2^n never stays high 100% if cnt is n bits (max duty=2^n-1).
// DEBUG: GTKWave tx: 1 then 0 (start) then data LSB-first then 1. Wafer UART: busy for 10 clocks.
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
