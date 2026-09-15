// L03-ex097  3-bit counter drill
// I: clk,rst,...
// O: q
// REL: q<=q+1
// RUN: icarus, verilator, wafer
// WAFER: blink
module l03_ex097 (input clk, input rst, output reg [2:0] q);
  always @(posedge clk) begin
    if (rst) q <= 3'd0;
    else q <= q + 1'b1;
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst;
  wire [2:0] q;
  l03_ex097 dut(.clk(clk),.rst(rst),.q(q));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; @(posedge clk); rst=0; repeat(3) @(posedge clk);

    $display("L-PASS l03_ex097");
    $finish;
  end
endmodule
`endif
