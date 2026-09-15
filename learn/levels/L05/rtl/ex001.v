// L05-ex001  16x8 single-port RAM
// I: clk, we, addr, wdata
// O: rdata
// REL: rdata is mem[addr]; write when we=1 (read-old or write-first: here write-first)
// RUN: icarus, verilator, wafer
// WAFER: wishbone
// WHY: Memory is an array; write is clocked; these reads are combo (async). FIFO adds pointer flops.
// CLK: Write lands at posedge when `we`. Combo `rdata` may still show OLD data in the write cycle until NBA.
// FAIL: Overflow/underflow ignored (silent). Uninitialized mem → X. wr&&rd same cycle `cnt` order. ROM with X addr.
// DEBUG: Wave we,addr,wdata,rdata,cnt. After write, check rdata on the NEXT negedge.
module l05_ex001 (input clk, input we, input [3:0] addr, input [7:0] wdata, output [7:0] rdata);
  reg [7:0] mem [0:15];
  assign rdata = mem[addr];
  integer i;
  initial for (i=0;i<16;i=i+1) mem[i]=8'd0;
  always @(posedge clk) if (we) mem[addr] <= wdata;
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg we; reg [3:0] addr; reg [7:0] wdata;
  wire [7:0] rdata;
  l05_ex001 dut(.clk(clk),.we(we),.addr(addr),.wdata(wdata),.rdata(rdata));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    we=1; addr=4'd3; wdata=8'hA5; @(posedge clk);
    we=0; @(posedge clk); @(negedge clk); if(rdata!==8'hA5) $fatal;

    $display("L-PASS l05_ex001");
    $finish;
  end
endmodule
`endif
