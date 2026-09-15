`timescale 1ns/1ps
module tb;
  reg [7:0] a;
  wire [3:0] c;
  dut dut(.a(a),.c(c));
  initial begin
    a=8'hFF; #1; if(c!==4'd8) $fatal;

    $display("PASS P013");
    $finish;
  end
endmodule
