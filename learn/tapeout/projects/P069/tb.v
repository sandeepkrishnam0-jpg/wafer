`timescale 1ns/1ps
module tb;
  reg [7:0] a,b;
  wire [7:0] mn,mx;
  dut dut(.a(a),.b(b),.mn(mn),.mx(mx));
  initial begin
    a=8'd3; b=8'd9; #1; if(mn!==3||mx!==9) $fatal;

    $display("PASS P069");
    $finish;
  end
endmodule
