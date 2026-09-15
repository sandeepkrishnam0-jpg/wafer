`timescale 1ns/1ps
module tb;
  reg [2:0] op; reg [31:0] a,b;
  wire [31:0] y;
  dut dut(.op(op),.a(a),.b(b),.y(y));
  initial begin
    op=0; a=32'd5; b=32'd6; #1; if(y!==32'd11) $fatal;

    $display("PASS P053");
    $finish;
  end
endmodule
