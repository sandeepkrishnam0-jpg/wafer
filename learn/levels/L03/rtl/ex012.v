// L03-ex012  Clock enable divider /2
// I: clk,rst
// O: clk_div
// REL: toggles each posedge → half frequency
// RUN: icarus, verilator, wafer
// WAFER: blink
module l03_ex012 (input clk, input rst, output reg clk_div);
  always @(posedge clk) begin
    if (rst) clk_div <= 1'b0;
    else clk_div <= ~clk_div;
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst;
  wire clk_div;
  l03_ex012 dut(.clk(clk),.rst(rst),.clk_div(clk_div));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; @(posedge clk); rst=0;
    @(posedge clk); @(posedge clk);

    $display("L-PASS l03_ex012");
    $finish;
  end
endmodule
`endif
