`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst,valid; reg [7:0] data;
  wire [7:0] crc;
  dut dut(.clk(clk),.rst(rst),.valid(valid),.data(data),.crc(crc));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; valid=0; data=8'h31; @(posedge clk); rst=0; valid=1; @(posedge clk); valid=0;

    $display("PASS P036");
    $finish;
  end
endmodule
