// L03-ex010  Ring counter 4
// I: clk,rst
// O: q[3:0]
// REL: one-hot rotates: 0001→0010→0100→1000
// RUN: icarus, verilator, wafer
// WAFER: blink
module l03_ex010 (input clk, input rst, output reg [3:0] q);
  always @(posedge clk) begin
    if (rst) q <= 4'b0001;
    else q <= {q[2:0], q[3]};
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst;
  wire [3:0] q;
  l03_ex010 dut(.clk(clk),.rst(rst),.q(q));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; @(posedge clk); rst=0;
    @(posedge clk); @(negedge clk); if(q!==4'b0010) $fatal;

    $display("L-PASS l03_ex010");
    $finish;
  end
endmodule
`endif
