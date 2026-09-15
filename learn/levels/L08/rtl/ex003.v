// L08-ex003  Round-robin arbiter 2 masters
// I: clk,rst, r0, r1
// O: g0,g1
// REL: grant one requester; last winner remembered
// RUN: icarus, verilator, wafer
// WAFER: wishbone
// WHY: SoC glue: combo address decode + clocked slave registers. Bus is just those ports at a posedge.
// CLK: Master must hold addr/data/we through the slave's capturing posedge. AXI valid held until ready.
// FAIL: Grant is combo: changing r0/r1 the same cycle as last updates can glitch g0. Register grants for silicon.
// DEBUG: Wave addr,we,data,gpio. Wafer Wishbone: gpio becomes nonzero after Run.
module l08_ex003 (input clk, input rst, input r0, input r1, output g0, output g1);
  reg last;
  assign g0 = r0 && (!r1 || last==1'b1);
  assign g1 = r1 && (!r0 || last==1'b0);
  always @(posedge clk) begin
    if (rst) last <= 0;
    else if (g0) last <= 0;
    else if (g1) last <= 1;
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst,r0,r1;
  wire g0,g1;
  l08_ex003 dut(.clk(clk),.rst(rst),.r0(r0),.r1(r1),.g0(g0),.g1(g1));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; r0=0; r1=0; @(posedge clk); rst=0;
    r0=1; r1=1; @(posedge clk);

    $display("L-PASS l08_ex003");
    $finish;
  end
endmodule
`endif
