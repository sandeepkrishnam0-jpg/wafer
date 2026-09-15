// L02-ex002  4-bit subtractor
// I: a,b 4
// O: d, bout
// REL: {bout,d}=a-b unsigned
// RUN: icarus, verilator, wafer
// WAFER: alu
module l02_ex002 (input [3:0] a, input [3:0] b, output [3:0] d, output bout);
  assign {bout,d} = a - b;
endmodule

`ifdef SIM
module tb;
  reg [3:0] a,b;
  wire [3:0] d; wire bout;
  l02_ex002 dut(.a(a),.b(b),.d(d),.bout(bout));
  initial begin
    a=4'd9; b=4'd4; #1; if(d!==4'd5) $fatal;

    $display("L-PASS l02_ex002");
    $finish;
  end
endmodule
`endif
