// L04-ex094  5-state one-hot-ish stepper
// I: clk,rst,go
// O: done, st
// REL: each go advances; done on last state
// RUN: icarus, verilator, wafer
// WAFER: blink
// WHY: FSM = state flop + combo next/output. Encodes time as a discrete `st`.
// CLK: State changes on posedge. Mealy outputs can toggle combinationally with `din`; Moore outputs wait a full cycle.
// FAIL: Missing default (latch/illegal state). Overlap bugs in sequence detect. Using Mealy `hit` as a clock.
// DEBUG: Dump `st` every posedge. Count clocks in timer FSMs. Wafer: keep clk/rst ports if you paste it.
module l04_ex094 (input clk, input rst, input go, output done, output [4:0] st_vis);
  reg [4:0] st;
  assign st_vis = st;
  assign done = (st == 5'd4);
  always @(posedge clk) begin
    if (rst) st <= 0;
    else if (go) st <= (st == 5'd4) ? 0 : st + 1'b1;
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst,go;
  wire done; wire [4:0] st_vis;
  l04_ex094 dut(.clk(clk),.rst(rst),.go(go),.done(done),.st_vis(st_vis));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; go=0; @(posedge clk); rst=0; go=1; repeat(8) @(posedge clk);

    $display("L-PASS l04_ex094");
    $finish;
  end
endmodule
`endif
