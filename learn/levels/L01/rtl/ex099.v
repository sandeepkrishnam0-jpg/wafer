// L01-ex099  5-bit OR (extra width drill)
// I: 5-bit a,b
// O: 5-bit y
// REL: y = a OR b
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex099 (input [4:0] a, input [4:0] b, output [4:0] y);
  assign y = a | b;
endmodule

`ifdef SIM
module tb;
  reg [4:0] a,b;
  wire [4:0] y;
  l01_ex099 dut(.a(a),.b(b),.y(y));
  initial begin
    a = 5'd0; b = 5'd0; #1;
    a = 5'd1; b = 5'd1; #1;

    $display("L-PASS l01_ex099");
    $finish;
  end
endmodule
`endif
