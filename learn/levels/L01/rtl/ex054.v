// L01-ex054  Absolute difference 4 (unsigned min)
// I: a,b
// O: d
// REL: d = |a-b| unsigned
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex054 (input [3:0] a, input [3:0] b, output [3:0] d);
  assign d = (a > b) ? (a - b) : (b - a);
endmodule

`ifdef SIM
module tb;
  reg [3:0] a,b;
  wire [3:0] d;
  l01_ex054 dut(.a(a),.b(b),.d(d));
  initial begin
    a=4'd2; b=4'd7; #1; if(d!==4'd5) $fatal;

    $display("L-PASS l01_ex054");
    $finish;
  end
endmodule
`endif
