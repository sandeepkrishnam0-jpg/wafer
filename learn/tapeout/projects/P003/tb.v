`timescale 1ns/1ps
module tb;
  reg sel,d0,d1;
  wire y;
  dut dut(.sel(sel),.d0(d0),.d1(d1),.y(y));
  initial begin
    sel=0;d0=1;d1=0; #1; if(y!==1) $fatal; sel=1; #1; if(y!==0) $fatal;

    $display("PASS P003");
    $finish;
  end
endmodule
