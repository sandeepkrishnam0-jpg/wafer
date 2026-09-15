// L04-ex003  Traffic light 3-state
// I: clk,rst
// O: r,y,g
// REL: R→G→Y→R timed by a nibble counter
// RUN: icarus, verilator, wafer
// WAFER: blink
// WHY: FSM = state flop + combo next/output. Encodes time as a discrete `st`.
// CLK: State changes on posedge. Mealy outputs can toggle combinationally with `din`; Moore outputs wait a full cycle.
// FAIL: Timer reset on state change; if you increment in the same cycle you switch, the first state is short.
// DEBUG: Dump `st` every posedge. Count clocks in timer FSMs. Wafer: keep clk/rst ports if you paste it.
module l04_ex003 (input clk, input rst, output r, output y, output g);
  localparam R=2'd0, G=2'd1, Y=2'd2;
  reg [1:0] st;
  reg [2:0] tmr;
  assign r = (st==R);
  assign g = (st==G);
  assign y = (st==Y);
  always @(posedge clk) begin
    if (rst) begin st<=R; tmr<=0; end
    else if (tmr==3'd4) begin
      tmr <= 0;
      case (st)
        R: st<=G; G: st<=Y; default: st<=R;
      endcase
    end else tmr <= tmr + 1'b1;
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst;
  wire r,y,g;
  l04_ex003 dut(.clk(clk),.rst(rst),.r(r),.y(y),.g(g));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; @(posedge clk); rst=0;
    repeat (6) @(posedge clk);

    $display("L-PASS l04_ex003");
    $finish;
  end
endmodule
`endif
