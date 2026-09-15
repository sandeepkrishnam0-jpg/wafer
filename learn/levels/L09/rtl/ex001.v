// L09-ex001  TPU PE MAC (weight-stationary)
// I: clk,rst, load_w, w, a, psum_in
// O: psum_out, a_out
// REL: if load_w: wreg<=w; else psum_out<=psum_in+a*wreg; a_out<=a next hop
// RUN: icarus, verilator
// WAFER: no
module l09_ex001 (input clk, input rst, input load_w, input signed [7:0] w, input signed [7:0] a,
   input signed [15:0] psum_in, output reg signed [15:0] psum_out, output reg signed [7:0] a_out);
  reg signed [7:0] wreg;
  always @(posedge clk) begin
    if (rst) begin wreg<=0; psum_out<=0; a_out<=0; end
    else if (load_w) wreg <= w;
    else begin
      psum_out <= psum_in + (a * wreg);
      a_out <= a;
    end
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst,load_w; reg signed [7:0] w,a; reg signed [15:0] psum_in;
  wire signed [15:0] psum_out; wire signed [7:0] a_out;
  l09_ex001 dut(.clk(clk),.rst(rst),.load_w(load_w),.w(w),.a(a),.psum_in(psum_in),.psum_out(psum_out),.a_out(a_out));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; load_w=0; w=8'sd2; a=8'sd3; psum_in=0; @(posedge clk); rst=0;
    load_w=1; @(posedge clk); load_w=0; @(posedge clk); @(negedge clk);
    if (psum_out !== 16'sd6) $fatal;

    $display("L-PASS l09_ex001");
    $finish;
  end
endmodule
`endif
