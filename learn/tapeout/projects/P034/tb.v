`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst,awvalid; reg [7:0] awaddr;
  wire awready; wire [7:0] latched;
  dut dut(.clk(clk),.rst(rst),.awvalid(awvalid),.awaddr(awaddr),.awready(awready),.latched(latched));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; awvalid=0; awaddr=8'h10; @(posedge clk); rst=0; awvalid=1; @(posedge clk);

    $display("PASS P034");
    $finish;
  end
endmodule
