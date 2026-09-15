`timescale 1ns/1ps
module tb;
  reg [3:0] a,b; reg cin;
  wire [3:0] s; wire cout;
  dut dut(.a(a),.b(b),.cin(cin),.s(s),.cout(cout));
  initial begin
    a=4'd15;b=4'd1;cin=0; #1; if(s!==0||cout!==1) $fatal;

    $display("PASS P004");
    $finish;
  end
endmodule
