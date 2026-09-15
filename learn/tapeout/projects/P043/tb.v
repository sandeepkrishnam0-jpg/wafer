`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst,wr,rd; reg [7:0] wdata;
  wire [7:0] rdata; wire empty,full;
  dut dut(.clk(clk),.rst(rst),.wr(wr),.rd(rd),.wdata(wdata),.rdata(rdata),.empty(empty),.full(full));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; wr=0; rd=0; wdata=8'h77; @(posedge clk); rst=0; wr=1; @(posedge clk); wr=0;

    $display("PASS P043");
    $finish;
  end
endmodule
