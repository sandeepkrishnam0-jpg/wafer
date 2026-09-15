// L02-ex038  BCD add 4+4 (no correction)
// I: a,b [3:0]
// O: s[4:0]
// REL: binary sum; BCD correction is L02 next
// RUN: icarus, verilator, wafer
// WAFER: alu
module l02_ex038 (input [3:0] a, input [3:0] b, output [4:0] s);
  assign s = a + b;
endmodule

`ifdef SIM
module tb;
  reg [3:0] a,b;
  wire [4:0] s;
  l02_ex038 dut(.a(a),.b(b),.s(s));
  initial begin
    a=4'd8; b=4'd3; #1; if(s!==5'd11) $fatal;

    $display("L-PASS l02_ex038");
    $finish;
  end
endmodule
`endif
