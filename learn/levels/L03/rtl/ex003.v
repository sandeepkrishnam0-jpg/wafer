// L03-ex003  T flip-flop
// I: clk,rst,t
// O: q
// REL: if t then q<=~q else hold
// RUN: icarus, verilator, wafer
// WAFER: blink
// WHY: Sequential storage: posedge flop with NBA so all bits sample together.
// CLK: q updates on rising `clk` only. Hold `rst` for ≥1 posedge. Sample outputs on negedge to avoid TB races. Wafer Step = 1 period.
// FAIL: `t=0` must hold; `t=1` toggles **once per edge**. Two toggles/cycle means combo loop on q.
// DEBUG: Wave clk,rst,d,q. q must move one edge after d. Wafer blinker: led increments after Reset.
module l03_ex003 (input clk, input rst, input t, output reg q);
  always @(posedge clk) begin
    if (rst) q <= 1'b0;
    else if (t) q <= ~q;
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst,t;
  wire q;
  l03_ex003 dut(.clk(clk),.rst(rst),.t(t),.q(q));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; t=0; @(posedge clk);
    rst=0; t=1; @(posedge clk); @(posedge clk); @(negedge clk);
    if (q!==0) $fatal;

    $display("L-PASS l03_ex003");
    $finish;
  end
endmodule
`endif
