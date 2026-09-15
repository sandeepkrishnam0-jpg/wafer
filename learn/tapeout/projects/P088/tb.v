`timescale 1ns/1ps
module tb;
  reg [3:0] d;
  wire p;
  dut dut(.d(d),.p(p));
  initial begin
    d=4'b0000; #1; if(p!==1) $fatal;

    $display("PASS P088");
    $finish;
  end
endmodule
