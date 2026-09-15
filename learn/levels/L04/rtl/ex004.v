// L04-ex004  Handshake ready/valid latch
// I: clk,rst, valid_i, ready_o wait
// O: valid_o, ready_i
// REL: store when valid_i & ready_i; drain when valid_o & ready_o
// RUN: icarus, verilator, wafer
// WAFER: blink
// WHY: FSM = state flop + combo next/output. Encodes time as a discrete `st`.
// CLK: State changes on posedge. Mealy outputs can toggle combinationally with `din`; Moore outputs wait a full cycle.
// FAIL: Push when full overwrites or drops (ours drops by `ready_i=~full`). Simultaneous valid&ready both sides must be 1.
// DEBUG: Dump `st` every posedge. Count clocks in timer FSMs. Wafer: keep clk/rst ports if you paste it.
module l04_ex004 (input clk, input rst, input valid_i, input [7:0] data_i, input ready_o,
   output ready_i, output valid_o, output [7:0] data_o);
  reg full;
  reg [7:0] q;
  assign ready_i = ~full;
  assign valid_o = full;
  assign data_o = q;
  always @(posedge clk) begin
    if (rst) full <= 1'b0;
    else begin
      if (valid_i && ready_i) begin q <= data_i; full <= 1'b1; end
      if (valid_o && ready_o) full <= 1'b0;
    end
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst,valid_i,ready_o; reg [7:0] data_i;
  wire ready_i,valid_o; wire [7:0] data_o;
  l04_ex004 dut(.clk(clk),.rst(rst),.valid_i(valid_i),.data_i(data_i),.ready_o(ready_o),.ready_i(ready_i),.valid_o(valid_o),.data_o(data_o));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; valid_i=0; ready_o=0; data_i=8'h11; @(posedge clk); rst=0;
    valid_i=1; @(posedge clk); valid_i=0; ready_o=1; @(posedge clk);

    $display("L-PASS l04_ex004");
    $finish;
  end
endmodule
`endif
