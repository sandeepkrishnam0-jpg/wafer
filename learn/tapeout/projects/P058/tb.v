`timescale 1ns/1ps
module tb;
  reg signed [15:0] x;
  wire signed [15:0] y;
  dut dut(.x(x),.y(y));
  initial begin
    x=-16'sd3; #1; if(y!==0) $fatal; x=16'sd4; #1; if(y!==16'sd4) $fatal;

    $display("PASS P058");
    $finish;
  end
endmodule
