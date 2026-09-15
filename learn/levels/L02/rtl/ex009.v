// L02-ex009  16-bit incrementer
// I: a 16
// O: y
// REL: y=a+1 wrap
// RUN: icarus, verilator, wafer
// WAFER: alu
module l02_ex009 (input [15:0] a, output [15:0] y);
  assign y = a + 1'b1;
endmodule

`ifdef SIM
module tb;
  reg [15:0] a;
  wire [15:0] y;
  l02_ex009 dut(.a(a),.y(y));
  initial begin
    a=16'd1; #1; if(y!==16'd2) $fatal;

    $display("L-PASS l02_ex009");
    $finish;
  end
endmodule
`endif
