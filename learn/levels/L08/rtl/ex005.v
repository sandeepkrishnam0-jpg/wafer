// L08-ex005  MMIO UART TX register
// I: clk,rst, we, wdata
// O: start, data
// REL: CPU store to UART data kicks start 1 cycle
// RUN: icarus, verilator, wafer
// WAFER: uart
// WHY: SoC glue: combo address decode + clocked slave registers. Bus is just those ports at a posedge.
// CLK: Master must hold addr/data/we through the slave's capturing posedge. AXI valid held until ready.
// FAIL: Addr not in map (silent). Pulse valid for 1 cycle while ready=0. Two slaves one address. Arbiter starve.
// DEBUG: Wave addr,we,data,gpio. Wafer Wishbone: gpio becomes nonzero after Run.
module l08_ex005 (input clk, input rst, input we, input [7:0] wdata, output reg start, output reg [7:0] data);
  always @(posedge clk) begin
    if (rst) begin start<=0; data<=0; end
    else begin
      start <= we;
      if (we) data <= wdata;
    end
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst,we; reg [7:0] wdata;
  wire start; wire [7:0] data;
  l08_ex005 dut(.clk(clk),.rst(rst),.we(we),.wdata(wdata),.start(start),.data(data));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; we=0; wdata=8'h48; @(posedge clk); rst=0;
    we=1; @(posedge clk); @(negedge clk); if(data!==8'h48||start!==1) $fatal;

    $display("L-PASS l08_ex005");
    $finish;
  end
endmodule
`endif
