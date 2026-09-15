// L03-ex007  Shift register left 8
// I: clk,rst,din
// O: q
// REL: q <= {q[6:0], din}
// RUN: icarus, verilator, wafer
// WAFER: blink
module l03_ex007 (input clk, input rst, input din, output reg [7:0] q);
  always @(posedge clk) begin
    if (rst) q <= 8'd0;
    else q <= {q[6:0], din};
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst,din;
  wire [7:0] q;
  l03_ex007 dut(.clk(clk),.rst(rst),.din(din),.q(q));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; din=0; @(posedge clk); rst=0;
    din=1; @(posedge clk);
    din=0; @(posedge clk); @(negedge clk);
    if (q[1]!==1'b1) $fatal;

    $display("L-PASS l03_ex007");
    $finish;
  end
endmodule
`endif
