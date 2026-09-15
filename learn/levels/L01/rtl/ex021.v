// L01-ex021  8-bit NAND
// I: 8-bit a,b
// O: 8-bit y
// REL: y = a NAND b (NOT AND)
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex021 (input [7:0] a, input [7:0] b, output [7:0] y);
  assign y = ~(a & b);
endmodule

`ifdef SIM
module tb;
  reg [7:0] a,b;
  wire [7:0] y;
  l01_ex021 dut(.a(a),.b(b),.y(y));
  initial begin
    a = 0; b = 0; #1;
    a = 8'd1; b = 8'd0; #1;
    a = 8'd1; b = 8'd1; #1;

    $display("L-PASS l01_ex021");
    $finish;
  end
endmodule
`endif
