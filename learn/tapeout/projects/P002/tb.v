`timescale 1ns/1ps
module tb;
  reg a,b;
  wire y;
  dut dut(.a(a),.b(b),.y(y));
  initial begin
    a=1;b=1; #1; if(y!==0) $fatal;

    $display("PASS P002");
    $finish;
  end
endmodule
