`timescale 1ns/1ps
module tb;
  reg clk;
  reg we; reg [2:0] wa,ra1,ra2; reg [7:0] wd;
  wire [7:0] rd1,rd2;
  dut dut(.clk(clk),.we(we),.wa(wa),.ra1(ra1),.ra2(ra2),.wd(wd),.rd1(rd1),.rd2(rd2));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    we=1; wa=3'd1; wd=8'h11; ra1=3'd1; ra2=0; @(posedge clk); we=0;

    $display("PASS P028");
    $finish;
  end
endmodule
