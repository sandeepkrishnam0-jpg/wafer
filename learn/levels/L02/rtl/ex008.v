// L02-ex008  16-bit subtractor
// I: a,b 16
// O: d, bout
// REL: {bout,d}=a-b unsigned
// RUN: icarus, verilator, wafer
// WAFER: alu
module l02_ex008 (input [15:0] a, input [15:0] b, output [15:0] d, output bout);
  assign {bout,d} = a - b;
endmodule

`ifdef SIM
module tb;
  reg [15:0] a,b;
  wire [15:0] d; wire bout;
  l02_ex008 dut(.a(a),.b(b),.d(d),.bout(bout));
  initial begin
    a=16'd9; b=16'd4; #1; if(d!==16'd5) $fatal;

    $display("L-PASS l02_ex008");
    $finish;
  end
endmodule
`endif
