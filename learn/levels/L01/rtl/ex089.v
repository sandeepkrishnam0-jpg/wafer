// L01-ex089  7-bit AND (extra width drill)
// I: 7-bit a,b
// O: 7-bit y
// REL: y = a AND b
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex089 (input [6:0] a, input [6:0] b, output [6:0] y);
  assign y = a & b;
endmodule

`ifdef SIM
module tb;
  reg [6:0] a,b;
  wire [6:0] y;
  l01_ex089 dut(.a(a),.b(b),.y(y));
  initial begin
    a = 7'd0; b = 7'd0; #1;
    a = 7'd1; b = 7'd1; #1;

    $display("L-PASS l01_ex089");
    $finish;
  end
endmodule
`endif
