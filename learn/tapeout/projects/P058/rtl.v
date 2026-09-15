module dut (input signed [15:0] x, output signed [15:0] y);
  assign y = (x<0) ? 16'sd0 : x;
endmodule
