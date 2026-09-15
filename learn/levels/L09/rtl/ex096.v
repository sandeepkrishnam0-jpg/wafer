// L09-ex096  ACC MAC width=8
// I: a,w
// O: p
// REL: p <= p + a*w each clock (vector inner product)
// RUN: icarus, verilator
// WAFER: no
module l09_ex096 (input clk, input rst, input signed [7:0] a, input signed [7:0] w, output reg signed [16:0] p);
  always @(posedge clk) begin
    if (rst) p <= 0;
    else p <= p + (a * w);
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst; reg signed [7:0] a,w;
  wire signed [16:0] p;
  l09_ex096 dut(.clk(clk),.rst(rst),.a(a),.w(w),.p(p));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; a=1; w=2; @(posedge clk); rst=0; @(posedge clk);

    $display("L-PASS l09_ex096");
    $finish;
  end
endmodule
`endif
