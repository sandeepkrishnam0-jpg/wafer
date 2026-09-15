`timescale 1ns/1ps
module tb;
  reg [7:0] a;
  wire [3:0] n;
  dut dut(.a(a),.n(n));
  initial begin
    a=8'h10; #1; if(n!==4'd3) $fatal;

    $display("PASS P071");
    $finish;
  end
endmodule
