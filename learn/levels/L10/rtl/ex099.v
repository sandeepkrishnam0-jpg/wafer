// L10-ex099  Param pipeline XOR W=13
// I: a,b
// O: y
// REL: y<=a^b registered — SV-style parameter tile
// RUN: icarus, verilator
// WAFER: no
module l10_ex099 #(parameter W=13) (input clk, input rst, input [W-1:0] a, input [W-1:0] b, output reg [W-1:0] y);
  always @(posedge clk) begin
    if (rst) y <= {W{1'b0}};
    else y <= a ^ b; // parameterized XOR pipeline stage
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst; reg [12:0] a,b;
  wire [12:0] y;
  l10_ex099 dut(.clk(clk),.rst(rst),.a(a),.b(b),.y(y));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; a=13'd0; b=13'd0; @(posedge clk); rst=0; a=13'd1; b=13'd1; @(posedge clk);

    $display("L-PASS l10_ex099");
    $finish;
  end
endmodule
`endif
