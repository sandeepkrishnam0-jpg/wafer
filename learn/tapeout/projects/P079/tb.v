`timescale 1ns/1ps
module tb;
  
  wire [7:0] id;
  dut dut(.id(id));
  initial begin
    #1; if(id!==8'hA5) $fatal;

    $display("PASS P079");
    $finish;
  end
endmodule
