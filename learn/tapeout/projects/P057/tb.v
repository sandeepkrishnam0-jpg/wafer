`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst,load_w; reg signed [7:0] w,a; reg signed [15:0] psum_in;
  wire signed [15:0] psum_out; wire signed [7:0] a_out;
  dut dut(.clk(clk),.rst(rst),.load_w(load_w),.w(w),.a(a),.psum_in(psum_in),.psum_out(psum_out),.a_out(a_out));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; load_w=0; w=8'sd2; a=8'sd3; psum_in=0; @(posedge clk); rst=0;
    load_w=1; @(posedge clk); load_w=0; @(posedge clk); @(negedge clk); if(psum_out!==16'sd6) $fatal;

    $display("PASS P057");
    $finish;
  end
endmodule
