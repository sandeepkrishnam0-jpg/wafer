// L04-ex002  Moore sequence detector 110
// I: clk,rst,din
// O: hit
// REL: hit is 1 in a state, not combo of input (Moore)
// RUN: icarus, verilator, wafer
// WAFER: blink
// WHY: FSM = state flop + combo next/output. Encodes time as a discrete `st`.
// CLK: State changes on posedge. Mealy outputs can toggle combinationally with `din`; Moore outputs wait a full cycle.
// FAIL: Hit is a state: it rises the cycle AFTER the last bit. TBs that expect same-cycle fail.
// DEBUG: Dump `st` every posedge. Count clocks in timer FSMs. Wafer: keep clk/rst ports if you paste it.
module l04_ex002 (input clk, input rst, input din, output hit);
  localparam S0=2'd0, S1=2'd1, S2=2'd2, S3=2'd3;
  reg [1:0] st;
  assign hit = (st==S3);
  always @(posedge clk) begin
    if (rst) st <= S0;
    else begin
      case (st)
        S0: st <= din ? S1 : S0;
        S1: st <= din ? S2 : S0;
        S2: st <= din ? S2 : S3;
        S3: st <= din ? S1 : S0;
        default: st <= S0;
      endcase
    end
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst,din;
  wire hit;
  l04_ex002 dut(.clk(clk),.rst(rst),.din(din),.hit(hit));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; din=0; @(posedge clk); rst=0;
    din=1; @(posedge clk); din=1; @(posedge clk); din=0; @(posedge clk);
    @(negedge clk); if(hit!==1) $fatal;

    $display("L-PASS l04_ex002");
    $finish;
  end
endmodule
`endif
