// L01-ex017  4-bit XOR
// I: 4-bit a,b
// O: 4-bit y
// REL: y = a XOR b (1 if inputs differ)
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex017 (input [3:0] a, input [3:0] b, output [3:0] y);
  assign y = a ^ b;
endmodule

`ifdef SIM
module tb;
  reg [3:0] a,b;
  wire [3:0] y;
  l01_ex017 dut(.a(a),.b(b),.y(y));
  initial begin
    a = 0; b = 0; #1;
    a = 4'd1; b = 4'd0; #1;
    a = 4'd1; b = 4'd1; #1;

    $display("L-PASS l01_ex017");
    $finish;
  end
endmodule
`endif
