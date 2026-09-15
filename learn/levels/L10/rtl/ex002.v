// L10-ex002  RV32I ALU slice (ADD/AND/OR/XOR/SLT)
// I: op,a,b [31:0]
// O: y
// REL: subset of RISC-V ALU — Wally/PicoRV32 cousin
// RUN: icarus, verilator
// WAFER: no
module l10_ex002 (input [2:0] op, input [31:0] a, input [31:0] b, output [31:0] y);
  assign y =
    (op==3'd0) ? (a+b) :
    (op==3'd1) ? (a-b) :
    (op==3'd2) ? (a&b) :
    (op==3'd3) ? (a|b) :
    (op==3'd4) ? (a^b) :
    (op==3'd5) ? {31'd0, a<b} : a;
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg [2:0] op; reg [31:0] a,b;
  wire [31:0] y;
  l10_ex002 dut(.op(op),.a(a),.b(b),.y(y));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    op=3'd0; a=32'd5; b=32'd6; #1; if(y!==32'd11) $fatal;

    $display("L-PASS l10_ex002");
    $finish;
  end
endmodule
`endif
