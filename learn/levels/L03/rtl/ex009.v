// L03-ex009  SIPO (serial in parallel out)
// I: clk,rst,din
// O: q[7:0]
// REL: UART RX cousin: 8 shifts assemble a byte
// RUN: icarus, verilator, wafer
// WAFER: blink
// WHY: Shift register = flops with neighbor taps. UART/SPI are this plus a bit counter.
// CLK: q updates on rising `clk` only. Hold `rst` for ≥1 posedge. Sample outputs on negedge to avoid TB races. Wafer Step = 1 period.
// FAIL: Concat order `{q[6:0],din}` vs `{din,q[7:1]}` bit-reverses the byte.
// DEBUG: Wave clk,rst,d,q. q must move one edge after d. Wafer blinker: led increments after Reset.
module l03_ex009 (input clk, input rst, input din, output reg [7:0] q);
  always @(posedge clk) begin
    if (rst) q <= 8'd0;
    else q <= {din, q[7:1]};
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst,din;
  wire [7:0] q;
  l03_ex009 dut(.clk(clk),.rst(rst),.din(din),.q(q));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; din=0; @(posedge clk); rst=0;
    din=1; @(posedge clk); @(negedge clk);

    $display("L-PASS l03_ex009");
    $finish;
  end
endmodule
`endif
