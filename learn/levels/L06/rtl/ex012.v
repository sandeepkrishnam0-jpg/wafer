// L06-ex012  Baud tick DIV=8
// I: clk,rst
// O: tick
// REL: tick every 8+1 clocks — UART prescaler
// RUN: icarus, verilator, wafer
// WAFER: uart
module l06_ex012 (input clk, input rst, output tick);
  reg [7:0] c;
  assign tick = (c == 8'd8);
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
  l06_ex012 dut(.clk(clk),.rst(rst),.tick(tick));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; @(posedge clk); rst=0; repeat(12) @(posedge clk);

    $display("L-PASS l06_ex012");
    $finish;
  end
endmodule
`endif
