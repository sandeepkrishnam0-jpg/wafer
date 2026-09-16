module dut (input [15:0] x, output [15:0] y);
  // Two's-complement ReLU: MSB is the sign (same as `x < 0` when signed).
  assign y = x[15] ? 16'd0 : x;
endmodule
