`timescale 1ns/1ps
module tb;
  reg [2:0] op; reg [7:0] a,b;
  wire [7:0] y; wire z;
  dut dut(.op(op),.a(a),.b(b),.y(y),.z(z));
  initial begin
    op=0;a=8'h12;b=8'h34; #1; if(y!==8'h46) $fatal;

    $display("PASS P005");
    $finish;
  end
endmodule
