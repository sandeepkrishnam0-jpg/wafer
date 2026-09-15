// L10-ex001  Parameterized adder (WIDTH)
// I: a,b
// O: s
// REL: Verilog-2001 parameter default 8 — SV would use localparam
// RUN: icarus, verilator
// WAFER: no
module l10_ex001 #(parameter WIDTH=8) (input [WIDTH-1:0] a, input [WIDTH-1:0] b, output [WIDTH:0] s);
  assign s = a + b;
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg [7:0] a,b;
  wire [8:0] s;
  l10_ex001 dut(.a(a),.b(b),.s(s));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    a=8'd1; b=8'd2; #1; if(s!==9'd3) $fatal;

    $display("L-PASS l10_ex001");
    $finish;
  end
endmodule
`endif
