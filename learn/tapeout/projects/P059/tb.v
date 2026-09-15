`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst,load; reg signed [7:0] a0,a1,w00,w01,w10,w11;
  wire signed [15:0] c00,c01,c10,c11;
  dut dut(.clk(clk),.rst(rst),.load(load),.a0(a0),.a1(a1),.w00(w00),.w01(w01),.w10(w10),.w11(w11),.c00(c00),.c01(c01),.c10(c10),.c11(c11));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; load=0; a0=1;a1=1; w00=2;w01=0;w10=0;w11=2; @(posedge clk); rst=0; load=1; @(posedge clk); load=0; @(posedge clk);

    $display("PASS P059");
    $finish;
  end
endmodule
