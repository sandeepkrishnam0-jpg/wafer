`timescale 1ns/1ps
module tb;
  reg [7:0] a,b;
  wire [7:0] y;
  dut dut(.a(a),.b(b),.y(y));
  initial begin
    a=8'hF0;b=8'h20; #1; if(y!==8'hFF) $fatal;

    $display("PASS P015");
    $finish;
  end
endmodule
