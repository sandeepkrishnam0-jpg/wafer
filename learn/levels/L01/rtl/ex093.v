// L01-ex093  7-bit OR (extra width drill)
// I: 7-bit a,b
// O: 7-bit y
// REL: y = a OR b
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex093 (input [6:0] a, input [6:0] b, output [6:0] y);
  assign y = a | b;
endmodule

`ifdef SIM
module tb;
  reg [6:0] a,b;
  wire [6:0] y;
  l01_ex093 dut(.a(a),.b(b),.y(y));
  initial begin
    a = 7'd0; b = 7'd0; #1;
    a = 7'd1; b = 7'd1; #1;

    $display("L-PASS l01_ex093");
    $finish;
  end
endmodule
`endif
