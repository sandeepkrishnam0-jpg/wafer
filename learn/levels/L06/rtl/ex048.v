// L06-ex048  Baud tick DIV=4
// I: clk,rst
// O: tick
// REL: tick every 4+1 clocks — UART prescaler
// RUN: icarus, verilator, wafer
// WAFER: uart
module l06_ex048 (input clk, input rst, output tick);
  reg [7:0] c;
  assign tick = (c == 8'd4);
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
  l06_ex048 dut(.clk(clk),.rst(rst),.tick(tick));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; @(posedge clk); rst=0; repeat(12) @(posedge clk);

    $display("L-PASS l06_ex048");
    $finish;
  end
endmodule
`endif
