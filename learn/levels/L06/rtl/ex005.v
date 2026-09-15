// L06-ex005  GPIO output register (MMIO)
// I: clk,rst, we, wdata
// O: gpio_out
// REL: we stores pads — Wishbone GPIO slave
// RUN: icarus, verilator, wafer
// WAFER: wishbone
module l06_ex005 (input clk, input rst, input we, input [7:0] wdata, output reg [7:0] gpio_out);
  always @(posedge clk) begin
    if (rst) gpio_out <= 8'd0;
    else if (we) gpio_out <= wdata;
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst,we; reg [7:0] wdata;
  wire [7:0] gpio_out;
  l06_ex005 dut(.clk(clk),.rst(rst),.we(we),.wdata(wdata),.gpio_out(gpio_out));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; we=0; wdata=8'hA5; @(posedge clk); rst=0;
    we=1; @(posedge clk); @(negedge clk); if(gpio_out!==8'hA5) $fatal;

    $display("L-PASS l06_ex005");
    $finish;
  end
endmodule
`endif
