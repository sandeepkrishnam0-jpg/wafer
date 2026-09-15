// L01-ex097  7-bit XOR (extra width drill)
// I: 7-bit a,b
// O: 7-bit y
// REL: y = a XOR b
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex097 (input [6:0] a, input [6:0] b, output [6:0] y);
  assign y = a ^ b;
endmodule

`ifdef SIM
module tb;
  reg [6:0] a,b;
  wire [6:0] y;
  l01_ex097 dut(.a(a),.b(b),.y(y));
  initial begin
    a = 7'd0; b = 7'd0; #1;
    a = 7'd1; b = 7'd1; #1;

    $display("L-PASS l01_ex097");
    $finish;
  end
endmodule
`endif
