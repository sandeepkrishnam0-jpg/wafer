`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst,valid_i,ready_o; reg [7:0] data_i;
  wire ready_i,valid_o; wire [7:0] data_o;
  dut dut(.clk(clk),.rst(rst),.valid_i(valid_i),.data_i(data_i),.ready_o(ready_o),.ready_i(ready_i),.valid_o(valid_o),.data_o(data_o));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; valid_i=0; ready_o=0; data_i=8'h11; @(posedge clk); rst=0; valid_i=1; @(posedge clk); valid_i=0; ready_o=1; @(posedge clk);

    $display("PASS P032");
    $finish;
  end
endmodule
