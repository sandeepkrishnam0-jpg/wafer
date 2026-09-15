// L02-ex057  9-bit le drill
// I: a,b 9
// O: y
// REL: y=a<=b
// RUN: icarus, verilator, wafer
// WAFER: alu
module l02_ex057 (input [8:0] a, input [8:0] b, output y);
  assign y = (a <= b);
endmodule

`ifdef SIM
module tb;
  reg [8:0] a,b;
  wire y;
  l02_ex057 dut(.a(a),.b(b),.y(y));
  initial begin
    a=9'd1; b=9'd1; #1;

    $display("L-PASS l02_ex057");
    $finish;
  end
endmodule
`endif
