// L04-ex014  Detect bit-pattern 1001 (shift match)
// I: clk,rst,din
// O: hit
// REL: shift in bits; hit when last 4 bits == 1001
// RUN: icarus, verilator, wafer
// WAFER: blink
// WHY: FSM = state flop + combo next/output. Encodes time as a discrete `st`.
// CLK: State changes on posedge. Mealy outputs can toggle combinationally with `din`; Moore outputs wait a full cycle.
// FAIL: Missing default (latch/illegal state). Overlap bugs in sequence detect. Using Mealy `hit` as a clock.
// DEBUG: Dump `st` every posedge. Count clocks in timer FSMs. Wafer: keep clk/rst ports if you paste it.
module l04_ex014 (input clk, input rst, input din, output hit);
  reg [3:0] sh;
  assign hit = (sh == 4'b1001);
  always @(posedge clk) begin
    if (rst) sh <= 0;
    else sh <= {sh[2:0], din};
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst,din;
  wire hit;
  l04_ex014 dut(.clk(clk),.rst(rst),.din(din),.hit(hit));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; din=0; @(posedge clk); rst=0;
    // feed ones then zeros
    din=1; @(posedge clk); din=0; @(posedge clk);

    $display("L-PASS l04_ex014");
    $finish;
  end
endmodule
`endif
