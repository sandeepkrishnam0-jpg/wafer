// L06-ex005  GPIO output register (MMIO)
// I: clk,rst, we, wdata
// O: gpio_out
// REL: we stores pads — Wishbone GPIO slave
// RUN: icarus, verilator, wafer
// WAFER: wishbone
// WHY: Serial IO = shifter + bit index FSM. GPIO/PWM are flops. CRC is an LFSR flop.
// CLK: One bit per posedge in the UART lab (baud=clk). `tx` of the start bit is visible AFTER the start posedge. Idle=1.
// FAIL: `we` must be 1 at posedge. CPU store that is combo for 0 time in a TB without a clocked we misses the pad.
// DEBUG: GTKWave tx: 1 then 0 (start) then data LSB-first then 1. Wafer UART: busy for 10 clocks.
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
