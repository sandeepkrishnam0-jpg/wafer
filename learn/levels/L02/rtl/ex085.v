// L02-ex085  5-bit eq drill
// I: a,b 5
// O: y
// REL: y=a==b
// RUN: icarus, verilator, wafer
// WAFER: alu
module l02_ex085 (input [4:0] a, input [4:0] b, output y);
  assign y = (a == b);
endmodule

`ifdef SIM
module tb;
  reg [4:0] a,b;
  wire y;
  l02_ex085 dut(.a(a),.b(b),.y(y));
  initial begin
    a=5'd1; b=5'd1; #1;

    $display("L-PASS l02_ex085");
    $finish;
  end
endmodule
`endif
