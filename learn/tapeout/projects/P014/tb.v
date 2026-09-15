`timescale 1ns/1ps
module tb;
  reg [3:0] bcd;
  wire [6:0] seg;
  dut dut(.bcd(bcd),.seg(seg));
  initial begin
    bcd=4'd1; #1; if(seg!==7'b0110000) $fatal;

    $display("PASS P014");
    $finish;
  end
endmodule
