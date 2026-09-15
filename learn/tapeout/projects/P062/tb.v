`timescale 1ns/1ps
module tb;
  reg [7:0] d;
  wire p;
  dut dut(.d(d),.p(p));
  initial begin
    d=8'b0000_0001; #1; if(p!==1) $fatal;

    $display("PASS P062");
    $finish;
  end
endmodule
