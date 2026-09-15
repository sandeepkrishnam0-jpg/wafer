`timescale 1ns/1ps
module tb;
  reg signed [15:0] x;
  wire signed [7:0] q;
  dut dut(.x(x),.q(q));
  initial begin
    x=16'sd16; #1; if(q!==8'sd1) $fatal;

    $display("PASS P060");
    $finish;
  end
endmodule
