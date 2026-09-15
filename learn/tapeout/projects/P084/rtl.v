module dut (input [15:0] a, output [15:0] y);
  assign y = {a[7:0], a[15:8]};
endmodule
