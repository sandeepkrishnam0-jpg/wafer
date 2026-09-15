// L03-ex004  8-bit up counter (Wafer blinker)
// I: clk,rst
// O: led[7:0]
// REL: led<=led+1 each posedge — GPIO blinker lab
// RUN: icarus, verilator, wafer
// WAFER: blink
// WHY: Sequential storage: posedge flop with NBA so all bits sample together.
// CLK: q updates on rising `clk` only. Hold `rst` for ≥1 posedge. Sample outputs on negedge to avoid TB races. Wafer Step = 1 period.
// FAIL: Off-by-one wrap (`==9` vs `==10`). PWM `cnt<duty` is unsigned; duty=0 is always-low, not always-high.
// DEBUG: Wave clk,rst,d,q. q must move one edge after d. Wafer blinker: led increments after Reset.
module l03_ex004 (input clk, input rst, output reg [7:0] led);
  always @(posedge clk) begin
    if (rst) led <= 8'd0;
    else led <= led + 8'd1;
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst;
  wire [7:0] led;
  l03_ex004 dut(.clk(clk),.rst(rst),.led(led));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; @(posedge clk); @(posedge clk);
    rst=0;
    repeat (5) @(posedge clk);
    @(negedge clk);
    if (led < 8'd4) $fatal;

    $display("L-PASS l03_ex004");
    $finish;
  end
endmodule
`endif
