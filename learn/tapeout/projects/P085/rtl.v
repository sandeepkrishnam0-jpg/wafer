module dut (input [7:0] old, input [7:0] setm, output [7:0] y);
  assign y = old | setm;
endmodule
