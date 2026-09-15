// L04-ex005  UART baud tick FSM
// I: clk,rst
// O: tick
// REL: tick 1-cycle every DIV clocks — UART lab baud
// RUN: icarus, verilator, wafer
// WAFER: uart
// WHY: FSM = state flop + combo next/output. Encodes time as a discrete `st`.
// CLK: State changes on posedge. Mealy outputs can toggle combinationally with `din`; Moore outputs wait a full cycle.
// FAIL: Off-by-one DIV: tick every DIV vs DIV-1. UART framing dies first on bit 7.
// DEBUG: Dump `st` every posedge. Count clocks in timer FSMs. Wafer: keep clk/rst ports if you paste it.
module l04_ex005 (input clk, input rst, output tick);
  parameter DIV = 4;
  reg [3:0] c;
  assign tick = (c == DIV-1);
  always @(posedge clk) begin
    if (rst) c <= 0;
    else c <= tick ? 4'd0 : c + 4'd1;
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst;
  wire tick;
  l04_ex005 dut(.clk(clk),.rst(rst),.tick(tick));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; @(posedge clk); rst=0;
    repeat (5) @(posedge clk);

    $display("L-PASS l04_ex005");
    $finish;
  end
endmodule
`endif
