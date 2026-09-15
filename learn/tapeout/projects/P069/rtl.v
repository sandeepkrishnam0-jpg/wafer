module dut (input [7:0] a, input [7:0] b, output [7:0] mn, output [7:0] mx);
  assign mn = (a<b)?a:b; assign mx=(a>b)?a:b;
endmodule
