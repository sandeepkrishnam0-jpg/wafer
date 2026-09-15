// L03-ex004  8-bit up counter (Wafer blinker)
// I: clk,rst
// O: led[7:0]
// REL: led<=led+1 each posedge — GPIO blinker lab
// RUN: icarus, verilator, wafer
// WAFER: blink
module l03_ex004 (input clk, input rst, output reg [7:0] led);
  always @(posedge clk) begin
    if (rst) led <= 8'd0;
    else led <= led + 8'd1;
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst;
  wire [7:0] led;
  l03_ex004 dut(.clk(clk),.rst(rst),.led(led));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; @(posedge clk); @(posedge clk);
    rst=0;
    repeat (5) @(posedge clk);
    @(negedge clk);
    if (led < 8'd4) $fatal;

    $display("L-PASS l03_ex004");
    $finish;
  end
endmodule
`endif
