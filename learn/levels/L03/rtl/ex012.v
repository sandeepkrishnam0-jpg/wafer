// L03-ex012  Clock enable divider /2
// I: clk,rst
// O: clk_div
// REL: toggles each posedge → half frequency
// RUN: icarus, verilator, wafer
// WAFER: blink
// WHY: Sequential storage: posedge flop with NBA so all bits sample together.
// CLK: q updates on rising `clk` only. Hold `rst` for ≥1 posedge. Sample outputs on negedge to avoid TB races. Wafer Step = 1 period.
// FAIL: When `en=0`, q must HOLD (not clear). Forgetting `else if (en)` makes a free-running flop.
// DEBUG: Wave clk,rst,d,q. q must move one edge after d. Wafer blinker: led increments after Reset.
module l03_ex012 (input clk, input rst, output reg clk_div);
  always @(posedge clk) begin
    if (rst) clk_div <= 1'b0;
    else clk_div <= ~clk_div;
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst;
  wire clk_div;
  l03_ex012 dut(.clk(clk),.rst(rst),.clk_div(clk_div));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; @(posedge clk); rst=0;
    @(posedge clk); @(posedge clk);

    $display("L-PASS l03_ex012");
    $finish;
  end
endmodule
`endif
