`timescale 1ns/1ps
module tb;
  reg [7:0] addr;
  wire [3:0] sel;
  dut dut(.addr(addr),.sel(sel));
  initial begin
    addr=8'h80; #1; if(sel!==4'b0100) $fatal;

    $display("PASS P025");
    $finish;
  end
endmodule
