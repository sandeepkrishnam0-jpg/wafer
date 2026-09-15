`timescale 1ns/1ps
module tb;
  reg [7:0] d;
  wire [2:0] id; wire valid;
  dut dut(.d(d),.id(id),.valid(valid));
  initial begin
    d=8'b0010_0000; #1; if(id!==3'd5) $fatal;

    $display("PASS P012");
    $finish;
  end
endmodule
