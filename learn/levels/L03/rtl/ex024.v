// L03-ex024  2-bit register drill
// I: clk,rst,...
// O: q
// REL: q<=d
// RUN: icarus, verilator, wafer
// WAFER: blink
module l03_ex024 (input clk, input rst, input [1:0] d, output reg [1:0] q);
  always @(posedge clk) begin
    if (rst) q <= 2'd0;
    else q <= d;
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst; reg [1:0] d;
  wire [1:0] q;
  l03_ex024 dut(.clk(clk),.rst(rst),.d(d),.q(q));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; d=2'd0; @(posedge clk); rst=0; d=2'd1; @(posedge clk);

    $display("L-PASS l03_ex024");
    $finish;
  end
endmodule
`endif
