`timescale 1ns/1ps
module tb;
  reg a,b,c;
  wire y;
  dut dut(.a(a),.b(b),.c(c),.y(y));
  initial begin
    a=1;b=1;c=0; #1; if(y!==1) $fatal; a=0;b=0;c=1; #1; if(y!==0) $fatal;

    $display("PASS P095");
    $finish;
  end
endmodule
