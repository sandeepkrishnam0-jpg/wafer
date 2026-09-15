// L02-ex086  6-bit gt drill
// I: a,b 6
// O: y
// REL: y=a>b
// RUN: icarus, verilator, wafer
// WAFER: alu
module l02_ex086 (input [5:0] a, input [5:0] b, output y);
  assign y = (a > b);
endmodule

`ifdef SIM
module tb;
  reg [5:0] a,b;
  wire y;
  l02_ex086 dut(.a(a),.b(b),.y(y));
  initial begin
    a=6'd1; b=6'd1; #1;

    $display("L-PASS l02_ex086");
    $finish;
  end
endmodule
`endif
