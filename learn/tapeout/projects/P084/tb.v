`timescale 1ns/1ps
module tb;
  reg [15:0] a;
  wire [15:0] y;
  dut dut(.a(a),.y(y));
  initial begin
    a=16'hA5C3; #1; if(y!==16'hC3A5) $fatal;

    $display("PASS P084");
    $finish;
  end
endmodule
