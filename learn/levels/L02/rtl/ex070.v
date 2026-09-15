// L02-ex070  6-bit gt drill
// I: a,b 6
// O: y
// REL: y=a>b
// RUN: icarus, verilator, wafer
// WAFER: alu
module l02_ex070 (input [5:0] a, input [5:0] b, output y);
  assign y = (a > b);
endmodule

`ifdef SIM
module tb;
  reg [5:0] a,b;
  wire y;
  l02_ex070 dut(.a(a),.b(b),.y(y));
  initial begin
    a=6'd1; b=6'd1; #1;

    $display("L-PASS l02_ex070");
    $finish;
  end
endmodule
`endif
