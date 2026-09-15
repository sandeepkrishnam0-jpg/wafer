// L04-ex001  Mealy sequence detector 101
// I: clk,rst, din
// O: hit
// REL: hit=1 in the cycle din completes 101 (Mealy uses input)
// RUN: icarus, verilator, wafer
// WAFER: blink
// WHY: FSM = state flop + combo next/output. Encodes time as a discrete `st`.
// CLK: State changes on posedge. Mealy outputs can toggle combinationally with `din`; Moore outputs wait a full cycle.
// FAIL: Hit is `(st==S2)&&din` — if you register `din` first, you turn it into Moore (late by 1).
// DEBUG: Dump `st` every posedge. Count clocks in timer FSMs. Wafer: keep clk/rst ports if you paste it.
module l04_ex001 (input clk, input rst, input din, output hit);
  localparam S0=2'd0, S1=2'd1, S2=2'd2;
  reg [1:0] st, nx;
  assign hit = (st==S2) && din;
  always @(posedge clk) begin
    if (rst) st <= S0;
    else st <= nx;
  end
  always @(*) begin
    nx = st;
    case (st)
      S0: nx = din ? S1 : S0;
      S1: nx = din ? S1 : S2;
      S2: nx = din ? S1 : S0;
      default: nx = S0;
    endcase
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst,din;
  wire hit;
  l04_ex001 dut(.clk(clk),.rst(rst),.din(din),.hit(hit));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; din=0; @(posedge clk); rst=0;
    din=1; @(posedge clk);
    din=0; @(posedge clk);
    din=1; @(posedge clk); @(negedge clk);
    if (hit!==1) $fatal;

    $display("L-PASS l04_ex001");
    $finish;
  end
endmodule
`endif
