// L09-ex005  ICG clock-gate latch style (combo AND)
// I: clk, en
// O: gclk
// REL: gclk = clk & en  (teaching only; silicon uses latch+AND)
// RUN: icarus, verilator
// WAFER: no
// WHY: TPU PE registers a weight and MACs on later cycles; ASIC hygiene (2FF, reset sync, ICG) is about time, not Boolean function.
// CLK: load_w cycle: capture w, skip MAC. Next posedges: psum_out<=psum_in+a*wreg (1-cycle MAC latency). CDC: 2 posedges.
// FAIL: THIS MODULE IS THE BUG PATTERN: `clk&en` glitches when en falls while clk=1. Silicon uses a latch-AND cell.
// DEBUG: Icarus/Verilator (`WAFER: no` for signed). After load+1 compute, psum must equal a*w. Dump load_w,wreg,a,psum. Not for Wafer (SV/signed/async rst or no matching lab).
module l09_ex005 (input clk, input en, output gclk);
  assign gclk = clk & en;
endmodule

`ifdef SIM
module tb;
  reg clk_i,en;
  wire gclk;
  l09_ex005 dut(.clk(clk_i),.en(en),.gclk(gclk));
  initial begin
    clk_i=1; en=0; #1; if(gclk!==0) $fatal; en=1; #1; if(gclk!==1) $fatal;

    $display("L-PASS l09_ex005");
    $finish;
  end
endmodule
`endif
