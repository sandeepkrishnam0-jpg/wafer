module dut (input [7:0] addr, output [3:0] sel);
  assign sel = 4'b0001 << addr[7:6];
endmodule
