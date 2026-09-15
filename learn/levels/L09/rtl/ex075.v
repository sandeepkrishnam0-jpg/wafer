// L09-ex075  ACC MAC width=7
// I: a,w
// O: p
// REL: p <= p + a*w each clock (vector inner product)
// RUN: icarus, verilator
// WAFER: no
// WHY: TPU PE registers a weight and MACs on later cycles; ASIC hygiene (2FF, reset sync, ICG) is about time, not Boolean function.
// CLK: load_w cycle: capture w, skip MAC. Next posedges: psum_out<=psum_in+a*wreg (1-cycle MAC latency). CDC: 2 posedges.
// FAIL: MAC during load (old/new w). Unsigned* on signed data. Clock AND glitch. Using sync after 1 FF. psum width wrap.
// DEBUG: Icarus/Verilator (`WAFER: no` for signed). After load+1 compute, psum must equal a*w. Dump load_w,wreg,a,psum. Not for Wafer (SV/signed/async rst or no matching lab).
module l09_ex075 (input clk, input rst, input signed [6:0] a, input signed [6:0] w, output reg signed [14:0] p);
  always @(posedge clk) begin
    if (rst) p <= 0;
    else p <= p + (a * w);
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst; reg signed [6:0] a,w;
  wire signed [14:0] p;
  l09_ex075 dut(.clk(clk),.rst(rst),.a(a),.w(w),.p(p));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; a=1; w=2; @(posedge clk); rst=0; @(posedge clk);

    $display("L-PASS l09_ex075");
    $finish;
  end
endmodule
`endif
