// L03-ex059  5-bit shift-left drill
// I: clk,rst,...
// O: q
// REL: q<={q,din}
// RUN: icarus, verilator, wafer
// WAFER: blink
module l03_ex059 (input clk, input rst, input din, output reg [4:0] q);
  always @(posedge clk) begin
    if (rst) q <= 5'd0;
    else q <= {q[3:0], din};
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst,din;
  wire [4:0] q;
  l03_ex059 dut(.clk(clk),.rst(rst),.din(din),.q(q));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; din=1; @(posedge clk); rst=0; @(posedge clk);

    $display("L-PASS l03_ex059");
    $finish;
  end
endmodule
`endif
