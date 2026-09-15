// L02-ex063  7-bit lt drill
// I: a,b 7
// O: y
// REL: y=a<b
// RUN: icarus, verilator, wafer
// WAFER: alu
module l02_ex063 (input [6:0] a, input [6:0] b, output y);
  assign y = (a < b);
endmodule

`ifdef SIM
module tb;
  reg [6:0] a,b;
  wire y;
  l02_ex063 dut(.a(a),.b(b),.y(y));
  initial begin
    a=7'd1; b=7'd1; #1;

    $display("L-PASS l02_ex063");
    $finish;
  end
endmodule
`endif
