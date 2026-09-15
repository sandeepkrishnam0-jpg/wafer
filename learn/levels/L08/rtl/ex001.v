// L08-ex001  Wishbone-style GPIO slave
// I: clk,rst, we, addr, data
// O: gpio
// REL: if we && addr==0 gpio<=data — Wafer Wishbone lab
// RUN: icarus, verilator, wafer
// WAFER: wishbone
// WHY: SoC glue: combo address decode + clocked slave registers. Bus is just those ports at a posedge.
// CLK: Master must hold addr/data/we through the slave's capturing posedge. AXI valid held until ready.
// FAIL: Addr not in map (silent). Pulse valid for 1 cycle while ready=0. Two slaves one address. Arbiter starve.
// DEBUG: Wave addr,we,data,gpio. Wafer Wishbone: gpio becomes nonzero after Run.
module l08_ex001 (input clk, input rst, input we, input [7:0] addr, input [7:0] data, output reg [7:0] gpio);
  always @(posedge clk) begin
    if (rst) gpio <= 0;
    else if (we && addr==8'd0) gpio <= data;
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst,we; reg [7:0] addr,data;
  wire [7:0] gpio;
  l08_ex001 dut(.clk(clk),.rst(rst),.we(we),.addr(addr),.data(data),.gpio(gpio));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; we=0; addr=0; data=8'h44; @(posedge clk); rst=0;
    we=1; @(posedge clk); @(negedge clk); if(gpio!==8'h44) $fatal;

    $display("L-PASS l08_ex001");
    $finish;
  end
endmodule
`endif
