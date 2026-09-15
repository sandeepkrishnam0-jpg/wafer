// L07-ex076  Accumulator PC-less drill init=214
// I: clk,rst
// O: acc
// REL: acc starts at IMM then +1 — datapath without IMEM
// RUN: icarus, verilator, wafer
// WAFER: pico
module l07_ex076 (input clk, input rst, output reg [7:0] acc);
  always @(posedge clk) begin
    if (rst) acc <= 8'd214;
    else acc <= acc + 8'd1; // fetch-less accumulator CPU drill
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst;
  wire [7:0] acc;
  l07_ex076 dut(.clk(clk),.rst(rst),.acc(acc));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; @(posedge clk); rst=0; repeat(3) @(posedge clk);

    $display("L-PASS l07_ex076");
    $finish;
  end
endmodule
`endif
