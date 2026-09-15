// L03-ex005  Up/down counter 8
// I: clk,rst,up
// O: q
// REL: q<=q+1 if up else q-1
// RUN: icarus, verilator, wafer
// WAFER: blink
// WHY: Sequential storage: posedge flop with NBA so all bits sample together.
// CLK: q updates on rising `clk` only. Hold `rst` for ≥1 posedge. Sample outputs on negedge to avoid TB races. Wafer Step = 1 period.
// FAIL: Off-by-one wrap (`==9` vs `==10`). PWM `cnt<duty` is unsigned; duty=0 is always-low, not always-high.
// DEBUG: Wave clk,rst,d,q. q must move one edge after d. Wafer blinker: led increments after Reset.
module l03_ex005 (input clk, input rst, input up, output reg [7:0] q);
  always @(posedge clk) begin
    if (rst) q <= 8'd0;
    else q <= up ? (q + 8'd1) : (q - 8'd1);
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst,up;
  wire [7:0] q;
  l03_ex005 dut(.clk(clk),.rst(rst),.up(up),.q(q));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; up=1; @(posedge clk); rst=0;
    repeat (3) @(posedge clk);
    @(negedge clk); if(q!==8'd3) $fatal;

    $display("L-PASS l03_ex005");
    $finish;
  end
endmodule
`endif
