// L03-ex011  Johnson counter 4
// I: clk,rst
// O: q
// REL: q<={q[2:0], ~q[3]}
// RUN: icarus, verilator, wafer
// WAFER: blink
// WHY: Sequential storage: posedge flop with NBA so all bits sample together.
// CLK: q updates on rising `clk` only. Hold `rst` for ≥1 posedge. Sample outputs on negedge to avoid TB races. Wafer Step = 1 period.
// FAIL: Off-by-one wrap (`==9` vs `==10`). PWM `cnt<duty` is unsigned; duty=0 is always-low, not always-high.
// DEBUG: Wave clk,rst,d,q. q must move one edge after d. Wafer blinker: led increments after Reset.
module l03_ex011 (input clk, input rst, output reg [3:0] q);
  always @(posedge clk) begin
    if (rst) q <= 4'b0000;
    else q <= {q[2:0], ~q[3]};
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst;
  wire [3:0] q;
  l03_ex011 dut(.clk(clk),.rst(rst),.q(q));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; @(posedge clk); rst=0;
    @(posedge clk); @(negedge clk); if(q[0]!==1) $fatal;

    $display("L-PASS l03_ex011");
    $finish;
  end
endmodule
`endif
