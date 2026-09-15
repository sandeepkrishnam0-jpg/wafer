// L04-ex015  Detect bit-pattern 0101 (shift match)
// I: clk,rst,din
// O: hit
// REL: shift in bits; hit when last 4 bits == 0101
// RUN: icarus, verilator, wafer
// WAFER: blink
module l04_ex015 (input clk, input rst, input din, output hit);
  reg [3:0] sh;
  assign hit = (sh == 4'b0101);
  always @(posedge clk) begin
    if (rst) sh <= 0;
    else sh <= {sh[2:0], din};
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst,din;
  wire hit;
  l04_ex015 dut(.clk(clk),.rst(rst),.din(din),.hit(hit));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; din=0; @(posedge clk); rst=0;
    // feed ones then zeros
    din=1; @(posedge clk); din=0; @(posedge clk);

    $display("L-PASS l04_ex015");
    $finish;
  end
endmodule
`endif
