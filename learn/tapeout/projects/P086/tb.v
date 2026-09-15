`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst,in_v; reg [7:0] in_d;
  wire out_v; wire [7:0] out_d;
  dut dut(.clk(clk),.rst(rst),.in_v(in_v),.in_d(in_d),.out_v(out_v),.out_d(out_d));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; in_v=0; in_d=8'hEE; @(posedge clk); rst=0; in_v=1; @(posedge clk); @(negedge clk); if(out_v!==1||out_d!==8'hEE) $fatal;

    $display("PASS P086");
    $finish;
  end
endmodule
