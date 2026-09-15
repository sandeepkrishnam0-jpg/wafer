// L02-ex031  8-bit barrel shift right
// I: a, sh
// O: y
// REL: y=a>>sh
// RUN: icarus, verilator, wafer
// WAFER: alu
module l02_ex031 (input [7:0] a, input [2:0] sh, output [7:0] y);
  assign y = a >> sh;
endmodule

`ifdef SIM
module tb;
  reg [7:0] a; reg [2:0] sh;
  wire [7:0] y;
  l02_ex031 dut(.a(a),.sh(sh),.y(y));
  initial begin
    a=8'h80; sh=3'd4; #1; if(y!==8'h08) $fatal;

    $display("L-PASS l02_ex031");
    $finish;
  end
endmodule
`endif
