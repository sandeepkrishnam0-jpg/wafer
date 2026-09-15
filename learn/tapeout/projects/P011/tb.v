`timescale 1ns/1ps
module tb;
  reg [7:0] a,b;
  wire eq;
  dut dut(.a(a),.b(b),.eq(eq));
  initial begin
    a=8'hA5;b=8'hA5; #1; if(eq!==1) $fatal;

    $display("PASS P011");
    $finish;
  end
endmodule
