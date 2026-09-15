// L02-ex029  4x4 unsigned multiply (combo)
// I: a,b [3:0]
// O: p[7:0]
// REL: p=a*b  (area-heavy; FPGA uses DSP)
// RUN: icarus, verilator, wafer
// WAFER: alu
module l02_ex029 (input [3:0] a, input [3:0] b, output [7:0] p);
  assign p = a * b;
endmodule

`ifdef SIM
module tb;
  reg [3:0] a,b;
  wire [7:0] p;
  l02_ex029 dut(.a(a),.b(b),.p(p));
  initial begin
    a=4'd3; b=4'd5; #1; if(p!==8'd15) $fatal;

    $display("L-PASS l02_ex029");
    $finish;
  end
endmodule
`endif
