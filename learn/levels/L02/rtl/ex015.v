// L02-ex015  16-bit bitwise XOR
// I: a,b 16
// O: y
// REL: y=a^b
// RUN: icarus, verilator, wafer
// WAFER: alu
module l02_ex015 (input [15:0] a, input [15:0] b, output [15:0] y);
  assign y = a ^ b;
endmodule

`ifdef SIM
module tb;
  reg [15:0] a,b;
  wire [15:0] y;
  l02_ex015 dut(.a(a),.b(b),.y(y));
  initial begin
    a=16'd15; b=16'd1; #1;

    $display("L-PASS l02_ex015");
    $finish;
  end
endmodule
`endif
