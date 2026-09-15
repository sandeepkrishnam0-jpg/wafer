`timescale 1ns/1ps
module tb;
  reg a;
  wire y;
  dut dut(.a(a),.y(y));
  initial begin
    a=0; #1; if(y!==1) $fatal; a=1; #1; if(y!==0) $fatal;

    $display("PASS P001");
    $finish;
  end
endmodule
