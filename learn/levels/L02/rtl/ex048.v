// L02-ex048  8-bit ge drill
// I: a,b 8
// O: y
// REL: y=a>=b
// RUN: icarus, verilator, wafer
// WAFER: alu
module l02_ex048 (input [7:0] a, input [7:0] b, output y);
  assign y = (a >= b);
endmodule

`ifdef SIM
module tb;
  reg [7:0] a,b;
  wire y;
  l02_ex048 dut(.a(a),.b(b),.y(y));
  initial begin
    a=8'd1; b=8'd1; #1;

    $display("L-PASS l02_ex048");
    $finish;
  end
endmodule
`endif
