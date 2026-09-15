// L03-ex001  D flip-flop async reset
// I: clk, rst, d
// O: q
// REL: q<=0 if rst else q<=d on posedge
// RUN: icarus, verilator, wafer
// WAFER: blink
// WHY: Sequential storage: posedge flop with NBA so all bits sample together.
// CLK: q updates on rising `clk` only. Hold `rst` for ≥1 posedge. Sample outputs on negedge to avoid TB races. Wafer Step = 1 period.
// FAIL: No reset → X forever. Blocking `=` in posedge → sim/synth mismatch. Gating the clock instead of using `en`.
// DEBUG: Wave clk,rst,d,q. q must move one edge after d. Wafer blinker: led increments after Reset.
module l03_ex001 (input clk, input rst, input d, output reg q);
  always @(posedge clk) begin
    if (rst) q <= 1'b0;
    else q <= d;
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst,d;
  wire q;
  l03_ex001 dut(.clk(clk),.rst(rst),.d(d),.q(q));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; d=1;
    @(posedge clk); @(posedge clk);
    rst=0; d=1;
    @(posedge clk); @(negedge clk);
    if (q !== 1'b1) $fatal;

    $display("L-PASS l03_ex001");
    $finish;
  end
endmodule
`endif
