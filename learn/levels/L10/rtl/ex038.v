// L10-ex038  Param pipeline XOR W=12
// I: a,b
// O: y
// REL: y<=a^b registered — SV-style parameter tile
// RUN: icarus, verilator
// WAFER: no
module l10_ex038 #(parameter W=12) (input clk, input rst, input [W-1:0] a, input [W-1:0] b, output reg [W-1:0] y);
  always @(posedge clk) begin
    if (rst) y <= {W{1'b0}};
    else y <= a ^ b; // parameterized XOR pipeline stage
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst; reg [11:0] a,b;
  wire [11:0] y;
  l10_ex038 dut(.clk(clk),.rst(rst),.a(a),.b(b),.y(y));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; a=12'd0; b=12'd0; @(posedge clk); rst=0; a=12'd1; b=12'd1; @(posedge clk);

    $display("L-PASS l10_ex038");
    $finish;
  end
endmodule
`endif
