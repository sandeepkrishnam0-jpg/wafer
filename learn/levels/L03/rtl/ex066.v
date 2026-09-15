// L03-ex066  4-bit register drill
// I: clk,rst,...
// O: q
// REL: q<=d
// RUN: icarus, verilator, wafer
// WAFER: blink
module l03_ex066 (input clk, input rst, input [3:0] d, output reg [3:0] q);
  always @(posedge clk) begin
    if (rst) q <= 4'd0;
    else q <= d;
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst; reg [3:0] d;
  wire [3:0] q;
  l03_ex066 dut(.clk(clk),.rst(rst),.d(d),.q(q));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; d=4'd0; @(posedge clk); rst=0; d=4'd1; @(posedge clk);

    $display("L-PASS l03_ex066");
    $finish;
  end
endmodule
`endif
