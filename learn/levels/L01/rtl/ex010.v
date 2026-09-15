// L01-ex010  2-bit NOR
// I: 2-bit a,b
// O: 2-bit y
// REL: y = a NOR b (NOT OR)
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex010 (input [1:0] a, input [1:0] b, output [1:0] y);
  assign y = ~(a | b);
endmodule

`ifdef SIM
module tb;
  reg [1:0] a,b;
  wire [1:0] y;
  l01_ex010 dut(.a(a),.b(b),.y(y));
  initial begin
    a = 0; b = 0; #1;
    a = 2'd1; b = 2'd0; #1;
    a = 2'd1; b = 2'd1; #1;

    $display("L-PASS l01_ex010");
    $finish;
  end
endmodule
`endif
