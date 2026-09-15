// L01-ex024  8-bit XNOR
// I: 8-bit a,b
// O: 8-bit y
// REL: y = a XNOR b (1 if inputs equal)
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex024 (input [7:0] a, input [7:0] b, output [7:0] y);
  assign y = ~(a ^ b);
endmodule

`ifdef SIM
module tb;
  reg [7:0] a,b;
  wire [7:0] y;
  l01_ex024 dut(.a(a),.b(b),.y(y));
  initial begin
    a = 0; b = 0; #1;
    a = 8'd1; b = 8'd0; #1;
    a = 8'd1; b = 8'd1; #1;

    $display("L-PASS l01_ex024");
    $finish;
  end
endmodule
`endif
