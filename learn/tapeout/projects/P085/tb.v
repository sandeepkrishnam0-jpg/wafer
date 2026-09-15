`timescale 1ns/1ps
module tb;
  reg [7:0] old,setm;
  wire [7:0] y;
  dut dut(.old(old),.setm(setm),.y(y));
  initial begin
    old=8'h01; setm=8'h80; #1; if(y!==8'h81) $fatal;

    $display("PASS P085");
    $finish;
  end
endmodule
