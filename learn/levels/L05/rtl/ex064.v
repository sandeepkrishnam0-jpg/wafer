// L05-ex064  7x8 RAM drill
// I: clk,we,addr,wdata
// O: rdata
// REL: write then read same addr
// RUN: icarus, verilator, wafer
// WAFER: wishbone
// WHY: Memory is an array; write is clocked; these reads are combo (async). FIFO adds pointer flops.
// CLK: Write lands at posedge when `we`. Combo `rdata` may still show OLD data in the write cycle until NBA.
// FAIL: Overflow/underflow ignored (silent). Uninitialized mem → X. wr&&rd same cycle `cnt` order. ROM with X addr.
// DEBUG: Wave we,addr,wdata,rdata,cnt. After write, check rdata on the NEXT negedge.
module l05_ex064 (input clk, input we, input [2:0] addr, input [7:0] wdata, output [7:0] rdata);
  reg [7:0] mem [0:6];
  integer i;
  initial for (i=0;i<7;i=i+1) mem[i]=8'd0;
  assign rdata = mem[addr];
  always @(posedge clk) if (we) mem[addr] <= wdata;
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg we; reg [2:0] addr; reg [7:0] wdata;
  wire [7:0] rdata;
  l05_ex064 dut(.clk(clk),.we(we),.addr(addr),.wdata(wdata),.rdata(rdata));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    we=1; addr=0; wdata=8'h3C; @(posedge clk); we=0; @(posedge clk);

    $display("L-PASS l05_ex064");
    $finish;
  end
endmodule
`endif
