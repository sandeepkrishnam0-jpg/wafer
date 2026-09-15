`timescale 1ns/1ps
module tb;
  reg [3:0] d;
  wire [6:0] c;
  dut dut(.d(d),.c(c));
  initial begin
    d=4'b0000; #1; if(c!==7'b0000000) $fatal; d=4'b0001; #1; if(c[0]!==1) $fatal;

    $display("PASS P096");
    $finish;
  end
endmodule
