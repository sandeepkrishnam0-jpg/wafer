`timescale 1ns/1ps
module tb;
  reg [3:0] a,b;
  wire [7:0] y;
  dut dut(.a(a),.b(b),.y(y));
  initial begin
    a=4'd3; b=4'd5; #1; if(y!==8'd15) $fatal; a=4'd15; b=4'd15; #1; if(y!==8'd225) $fatal;

    $display("PASS P092");
    $finish;
  end
endmodule
