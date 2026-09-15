// L03-ex014  Register with load and clear
// I: clk,rst,load,clr,d[7:0]
// O: q
// REL: priority rst, clr, load, hold
// RUN: icarus, verilator, wafer
// WAFER: blink
// WHY: Sequential storage: posedge flop with NBA so all bits sample together.
// CLK: q updates on rising `clk` only. Hold `rst` for ≥1 posedge. Sample outputs on negedge to avoid TB races. Wafer Step = 1 period.
// FAIL: No reset → X forever. Blocking `=` in posedge → sim/synth mismatch. Gating the clock instead of using `en`.
// DEBUG: Wave clk,rst,d,q. q must move one edge after d. Wafer blinker: led increments after Reset.
module l03_ex014 (input clk, input rst, input load, input clr, input [7:0] d, output reg [7:0] q);
  always @(posedge clk) begin
    if (rst || clr) q <= 8'd0;
    else if (load) q <= d;
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst,load,clr; reg [7:0] d;
  wire [7:0] q;
  l03_ex014 dut(.clk(clk),.rst(rst),.load(load),.clr(clr),.d(d),.q(q));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; load=0; clr=0; d=8'h55; @(posedge clk); rst=0;
    load=1; @(posedge clk); @(negedge clk); if(q!==8'h55) $fatal;

    $display("L-PASS l03_ex014");
    $finish;
  end
endmodule
`endif
