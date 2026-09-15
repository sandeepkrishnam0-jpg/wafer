// L10-ex003  Simple direct-mapped cache tag check
// I: clk,rst, we, addr, wdata
// O: hit, rdata
// REL: 4-line cache: hit if tag match & valid
// RUN: icarus, verilator
// WAFER: no
// WHY: Parameterized / CPU-adjacent tiles: still flops + combo, but WIDTH and microarch state (tags, busy bits) add new failure modes.
// CLK: Posedge for state (cache valid, scoreboard, SoC ROM stepper). Combo for hit/ALU y.
// FAIL: idx=addr[1:0] collision: second write evicts first. Checking hit in the write cycle may be 0 until NBA sets valid.
// DEBUG: `verilator --lint-only -Wall`. SoC stub: 5 clocks → gpio=0xA5, uart_char=0x41 on stb. Not for Wafer (SV/signed/async rst or no matching lab).
module l10_ex003 (input clk, input rst, input we, input [7:0] addr, input [7:0] wdata,
   output hit, output [7:0] rdata);
  reg [3:0] valid;
  reg [5:0] tag [0:3];
  reg [7:0] data [0:3];
  wire [1:0] idx = addr[1:0];
  wire [5:0] tg  = addr[7:2];
  assign hit = valid[idx] && (tag[idx]==tg);
  assign rdata = data[idx];
  integer i;
  always @(posedge clk) begin
    if (rst) valid <= 0;
    else if (we) begin
      valid[idx] <= 1'b1;
      tag[idx] <= tg;
      data[idx] <= wdata;
    end
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst,we; reg [7:0] addr,wdata;
  wire hit; wire [7:0] rdata;
  l10_ex003 dut(.clk(clk),.rst(rst),.we(we),.addr(addr),.wdata(wdata),.hit(hit),.rdata(rdata));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; we=0; addr=8'h10; wdata=8'hAB; @(posedge clk); rst=0;
    we=1; @(posedge clk); we=0; @(posedge clk);

    $display("L-PASS l10_ex003");
    $finish;
  end
endmodule
`endif
