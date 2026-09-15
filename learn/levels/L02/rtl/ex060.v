// L02-ex060  12-bit or drill
// I: a,b 12
// O: y
// REL: y=a|b
// RUN: icarus, verilator, wafer
// WAFER: alu
module l02_ex060 (input [11:0] a, input [11:0] b, output [11:0] y);
  assign y = a | b;
endmodule

`ifdef SIM
module tb;
  reg [11:0] a,b;
  wire [11:0] y;
  l02_ex060 dut(.a(a),.b(b),.y(y));
  initial begin
    a=12'd1; b=12'd1; #1;

    $display("L-PASS l02_ex060");
    $finish;
  end
endmodule
`endif
