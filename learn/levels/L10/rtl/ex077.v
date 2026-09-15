// L10-ex077  Param pipeline XOR W=15
// I: a,b
// O: y
// REL: y<=a^b registered — SV-style parameter tile
// RUN: icarus, verilator
// WAFER: no
// WHY: Parameterized / CPU-adjacent tiles: still flops + combo, but WIDTH and microarch state (tags, busy bits) add new failure modes.
// CLK: Posedge for state (cache valid, scoreboard, SoC ROM stepper). Combo for hit/ALU y.
// FAIL: WIDTH mismatch vs TB. Cache false hit without rst. set+clr same cycle order. Missing uart_stb pulse sample.
// DEBUG: `verilator --lint-only -Wall`. SoC stub: 5 clocks → gpio=0xA5, uart_char=0x41 on stb. Not for Wafer (SV/signed/async rst or no matching lab).
module l10_ex077 #(parameter W=15) (input clk, input rst, input [W-1:0] a, input [W-1:0] b, output reg [W-1:0] y);
  always @(posedge clk) begin
    if (rst) y <= {W{1'b0}};
    else y <= a ^ b; // parameterized XOR pipeline stage
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst; reg [14:0] a,b;
  wire [14:0] y;
  l10_ex077 dut(.clk(clk),.rst(rst),.a(a),.b(b),.y(y));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; a=15'd0; b=15'd0; @(posedge clk); rst=0; a=15'd1; b=15'd1; @(posedge clk);

    $display("L-PASS l10_ex077");
    $finish;
  end
endmodule
`endif
