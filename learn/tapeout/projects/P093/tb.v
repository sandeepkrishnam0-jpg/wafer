`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst,rx;
  wire [7:0] data; wire stb;
  dut dut(.clk(clk),.rst(rst),.rx(rx),.data(data),.stb(stb));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; rx=1; @(posedge clk); rst=0; @(posedge clk);
    rx=0; @(posedge clk);
    rx=1; @(posedge clk); rx=0; @(posedge clk); rx=1; @(posedge clk); rx=0; @(posedge clk);
    rx=1; @(posedge clk); rx=1; @(posedge clk); rx=0; @(posedge clk); rx=0; @(posedge clk);
    rx=1; @(posedge clk); @(negedge clk); if(data!==8'h35||stb!==1) $fatal;

    $display("PASS P093");
    $finish;
  end
endmodule
