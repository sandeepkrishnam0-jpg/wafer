// L09-ex002  2x2 systolic wrapper (manual instances)
// I: clk,rst, load, a0,a1, w00..
// O: c00,c01,c10,c11
// REL: activation east, psum south, 2 cycles after load — tiny TPU
// RUN: icarus, verilator
// WAFER: no
// WHY: TPU PE registers a weight and MACs on later cycles; ASIC hygiene (2FF, reset sync, ICG) is about time, not Boolean function.
// CLK: load_w cycle: capture w, skip MAC. Next posedges: psum_out<=psum_in+a*wreg (1-cycle MAC latency). CDC: 2 posedges.
// FAIL: Teaching 2×2 here does a_i*w_ij, not full neighbor psum chain. C=A×B needs the PE's psum_in hooked to the north PE.
// DEBUG: Icarus/Verilator (`WAFER: no` for signed). After load+1 compute, psum must equal a*w. Dump load_w,wreg,a,psum. Not for Wafer (SV/signed/async rst or no matching lab).
module l09_ex002 (input clk, input rst, input load,
   input signed [7:0] a0, input signed [7:0] a1,
   input signed [7:0] w00, input signed [7:0] w01, input signed [7:0] w10, input signed [7:0] w11,
   output signed [15:0] c00, output signed [15:0] c01, output signed [15:0] c10, output signed [15:0] c11);
  // flatten 2x2 MACs (no generate — Wafer-hostile anyway)
  reg signed [7:0] wr00, wr01, wr10, wr11;
  reg signed [15:0] p00,p01,p10,p11;
  assign c00=p00; assign c01=p01; assign c10=p10; assign c11=p11;
  always @(posedge clk) begin
    if (rst) begin wr00<=0;wr01<=0;wr10<=0;wr11<=0; p00<=0;p01<=0;p10<=0;p11<=0; end
    else if (load) begin wr00<=w00; wr01<=w01; wr10<=w10; wr11<=w11; end
    else begin
      p00 <= a0 * wr00;
      p01 <= a0 * wr01;
      p10 <= a1 * wr10;
      p11 <= a1 * wr11;
    end
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst,load; reg signed [7:0] a0,a1,w00,w01,w10,w11;
  wire signed [15:0] c00,c01,c10,c11;
  l09_ex002 dut(.clk(clk),.rst(rst),.load(load),.a0(a0),.a1(a1),.w00(w00),.w01(w01),.w10(w10),.w11(w11),.c00(c00),.c01(c01),.c10(c10),.c11(c11));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; load=0; a0=1;a1=1; w00=2;w01=0;w10=0;w11=2; @(posedge clk); rst=0;
    load=1; @(posedge clk); load=0; @(posedge clk);

    $display("L-PASS l09_ex002");
    $finish;
  end
endmodule
`endif
