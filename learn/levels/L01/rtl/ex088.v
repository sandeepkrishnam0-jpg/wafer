// L01-ex088  6-bit XOR (extra width drill)
// I: 6-bit a,b
// O: 6-bit y
// REL: y = a XOR b
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex088 (input [5:0] a, input [5:0] b, output [5:0] y);
  assign y = a ^ b;
endmodule

`ifdef SIM
module tb;
  reg [5:0] a,b;
  wire [5:0] y;
  l01_ex088 dut(.a(a),.b(b),.y(y));
  initial begin
    a = 6'd0; b = 6'd0; #1;
    a = 6'd1; b = 6'd1; #1;

    $display("L-PASS l01_ex088");
    $finish;
  end
endmodule
`endif
