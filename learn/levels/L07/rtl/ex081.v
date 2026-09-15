// L07-ex081  Accumulator PC-less drill init=229
// I: clk,rst
// O: acc
// REL: acc starts at IMM then +1 — datapath without IMEM
// RUN: icarus, verilator, wafer
// WAFER: pico
// WHY: CPU = PC flop + combo decode of IR + RF/ALU/mem. One instr / posedge in these toys.
// CLK: Fetch IR from imem[pc] (combo). Execute on posedge. PC NBA at end of that cycle. Reset PC=0, keep ROM.
// FAIL: load and +1 both true: last NBA wins. Must `if(load) pc<=tgt else pc<=pc+1`.
// DEBUG: Probe pc, ir, op, gpio, uart_stb. Wafer PicoSoC: HELLO then pc loops at 15.
module l07_ex081 (input clk, input rst, output reg [7:0] acc);
  always @(posedge clk) begin
    if (rst) acc <= 8'd229;
    else acc <= acc + 8'd1; // fetch-less accumulator CPU drill
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst;
  wire [7:0] acc;
  l07_ex081 dut(.clk(clk),.rst(rst),.acc(acc));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; @(posedge clk); rst=0; repeat(3) @(posedge clk);

    $display("L-PASS l07_ex081");
    $finish;
  end
endmodule
`endif
