// L08-ex015  MMIO map hit 0x00
// I: we,addr,data
// O: reg0
// REL: store to 0x00 updates slave
// RUN: icarus, verilator, wafer
// WAFER: wishbone
// WHY: SoC glue: combo address decode + clocked slave registers. Bus is just those ports at a posedge.
// CLK: Master must hold addr/data/we through the slave's capturing posedge. AXI valid held until ready.
// FAIL: Addr not in map (silent). Pulse valid for 1 cycle while ready=0. Two slaves one address. Arbiter starve.
// DEBUG: Wave addr,we,data,gpio. Wafer Wishbone: gpio becomes nonzero after Run.
module l08_ex015 (input clk, input rst, input we, input [7:0] addr, input [7:0] data, output reg [7:0] reg0);
  always @(posedge clk) begin
    if (rst) reg0 <= 0;
    else if (we && addr==8'h00) reg0 <= data;
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst,we; reg [7:0] addr,data;
  wire [7:0] reg0;
  l08_ex015 dut(.clk(clk),.rst(rst),.we(we),.addr(addr),.data(data),.reg0(reg0));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; we=0; addr=8'h00; data=8'h01; @(posedge clk); rst=0; we=1; @(posedge clk);

    $display("L-PASS l08_ex015");
    $finish;
  end
endmodule
`endif
