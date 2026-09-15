// L03-ex011  Johnson counter 4
// I: clk,rst
// O: q
// REL: q<={q[2:0], ~q[3]}
// RUN: icarus, verilator, wafer
// WAFER: blink
module l03_ex011 (input clk, input rst, output reg [3:0] q);
  always @(posedge clk) begin
    if (rst) q <= 4'b0000;
    else q <= {q[2:0], ~q[3]};
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst;
  wire [3:0] q;
  l03_ex011 dut(.clk(clk),.rst(rst),.q(q));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; @(posedge clk); rst=0;
    @(posedge clk); @(negedge clk); if(q[0]!==1) $fatal;

    $display("L-PASS l03_ex011");
    $finish;
  end
endmodule
`endif
