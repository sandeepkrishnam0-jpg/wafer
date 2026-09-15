// L01-ex061  Max of two 4-bit
// I: a,b
// O: m
// REL: m = max(a,b)
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex061 (input [3:0] a, input [3:0] b, output [3:0] m);
  assign m = (a > b) ? a : b;
endmodule

`ifdef SIM
module tb;
  reg [3:0] a,b;
  wire [3:0] m;
  l01_ex061 dut(.a(a),.b(b),.m(m));
  initial begin
    a=4'd8; b=4'd3; #1; if(m!==4'd8) $fatal;

    $display("L-PASS l01_ex061");
    $finish;
  end
endmodule
`endif
