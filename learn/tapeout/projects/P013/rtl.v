module dut (input [7:0] a, output [3:0] c);
  assign c = a[0]+a[1]+a[2]+a[3]+a[4]+a[5]+a[6]+a[7];
endmodule
