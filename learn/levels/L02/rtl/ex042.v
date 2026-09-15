// L02-ex042  Multiply-add MAC combo 4-bit
// I: a,b,c [3:0]
// O: y[8:0]
// REL: y=a*b+c  — one TPU PE without registers
// RUN: icarus, verilator, wafer
// WAFER: alu
module l02_ex042 (input [3:0] a, input [3:0] b, input [3:0] c, output [8:0] y);
  assign y = (a * b) + c;
endmodule

`ifdef SIM
module tb;
  reg [3:0] a,b,c;
  wire [8:0] y;
  l02_ex042 dut(.a(a),.b(b),.c(c),.y(y));
  initial begin
    a=4'd3; b=4'd3; c=4'd1; #1; if(y!==9'd10) $fatal;

    $display("L-PASS l02_ex042");
    $finish;
  end
endmodule
`endif
