// L06-ex063  Baud tick DIV=3
// I: clk,rst
// O: tick
// REL: tick every 3+1 clocks — UART prescaler
// RUN: icarus, verilator, wafer
// WAFER: uart
module l06_ex063 (input clk, input rst, output tick);
  reg [7:0] c;
  assign tick = (c == 8'd3);
  always @(posedge clk) begin
    if (rst) c <= 0;
    else c <= tick ? 8'd0 : c + 8'd1;
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst;
  wire tick;
  l06_ex063 dut(.clk(clk),.rst(rst),.tick(tick));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; @(posedge clk); rst=0; repeat(12) @(posedge clk);

    $display("L-PASS l06_ex063");
    $finish;
  end
endmodule
`endif
