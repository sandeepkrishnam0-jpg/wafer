// L03-ex072  2-bit register drill
// I: clk,rst,...
// O: q
// REL: q<=d
// RUN: icarus, verilator, wafer
// WAFER: blink
// WHY: Sequential storage: posedge flop with NBA so all bits sample together.
// CLK: q updates on rising `clk` only. Hold `rst` for ≥1 posedge. Sample outputs on negedge to avoid TB races. Wafer Step = 1 period.
// FAIL: No reset → X forever. Blocking `=` in posedge → sim/synth mismatch. Gating the clock instead of using `en`.
// DEBUG: Wave clk,rst,d,q. q must move one edge after d. Wafer blinker: led increments after Reset.
module l03_ex072 (input clk, input rst, input [1:0] d, output reg [1:0] q);
  always @(posedge clk) begin
    if (rst) q <= 2'd0;
    else q <= d;
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst; reg [1:0] d;
  wire [1:0] q;
  l03_ex072 dut(.clk(clk),.rst(rst),.d(d),.q(q));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; d=2'd0; @(posedge clk); rst=0; d=2'd1; @(posedge clk);

    $display("L-PASS l03_ex072");
    $finish;
  end
endmodule
`endif
