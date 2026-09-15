// L10-ex004  Scoreboard 4-entry busy bits
// I: clk,rst, set, clr, idx
// O: busy_vec
// REL: CPU issue logic: set on dispatch, clr on writeback
// RUN: icarus, verilator
// WAFER: no
// WHY: Parameterized / CPU-adjacent tiles: still flops + combo, but WIDTH and microarch state (tags, busy bits) add new failure modes.
// CLK: Posedge for state (cache valid, scoreboard, SoC ROM stepper). Combo for hit/ALU y.
// FAIL: set and clr same idx: last assignment wins. Document the priority or use if/else.
// DEBUG: `verilator --lint-only -Wall`. SoC stub: 5 clocks → gpio=0xA5, uart_char=0x41 on stb. Not for Wafer (SV/signed/async rst or no matching lab).
module l10_ex004 (input clk, input rst, input set, input clr, input [1:0] idx, output [3:0] busy_vec);
  reg [3:0] busy;
  assign busy_vec = busy;
  always @(posedge clk) begin
    if (rst) busy <= 0;
    else begin
      if (set) busy[idx] <= 1'b1;
      if (clr) busy[idx] <= 1'b0;
    end
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst,set,clr; reg [1:0] idx;
  wire [3:0] busy_vec;
  l10_ex004 dut(.clk(clk),.rst(rst),.set(set),.clr(clr),.idx(idx),.busy_vec(busy_vec));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; set=0; clr=0; idx=2'd1; @(posedge clk); rst=0;
    set=1; @(posedge clk); set=0; @(negedge clk); if(busy_vec[1]!==1) $fatal;

    $display("L-PASS l10_ex004");
    $finish;
  end
endmodule
`endif
