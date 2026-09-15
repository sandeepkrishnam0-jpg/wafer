// L01-ex094  3-bit XOR (extra width drill)
// I: 3-bit a,b
// O: 3-bit y
// REL: y = a XOR b
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex094 (input [2:0] a, input [2:0] b, output [2:0] y);
  assign y = a ^ b;
endmodule

`ifdef SIM
module tb;
  reg [2:0] a,b;
  wire [2:0] y;
  l01_ex094 dut(.a(a),.b(b),.y(y));
  initial begin
    a = 3'd0; b = 3'd0; #1;
    a = 3'd1; b = 3'd1; #1;

    $display("L-PASS l01_ex094");
    $finish;
  end
endmodule
`endif
