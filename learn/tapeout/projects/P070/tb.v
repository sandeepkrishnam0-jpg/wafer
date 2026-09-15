`timescale 1ns/1ps
module tb;
  reg [7:0] a; reg [2:0] sh;
  wire [7:0] y;
  dut dut(.a(a),.sh(sh),.y(y));
  initial begin
    a=8'h01; sh=3; #1; if(y!==8'h08) $fatal;

    $display("PASS P070");
    $finish;
  end
endmodule
