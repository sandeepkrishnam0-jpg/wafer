`timescale 1ns/1ps
module tb;
  reg [2:0] addr;
  wire [15:0] data;
  dut dut(.addr(addr),.data(data));
  initial begin
    addr=0; #1; if(data!==16'h7148) $fatal;

    $display("PASS P029");
    $finish;
  end
endmodule
