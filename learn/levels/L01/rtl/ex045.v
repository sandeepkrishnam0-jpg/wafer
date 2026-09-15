// L01-ex045  Greater-than 4-bit
// I: a,b
// O: gt
// REL: gt=1 iff a>b (unsigned)
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex045 (input [3:0] a, input [3:0] b, output gt);
  assign gt = (a > b);
endmodule

`ifdef SIM
module tb;
  reg [3:0] a,b;
  wire gt;
  l01_ex045 dut(.a(a),.b(b),.gt(gt));
  initial begin
    a=4'd9; b=4'd3; #1; if(gt!==1) $fatal;

    $display("L-PASS l01_ex045");
    $finish;
  end
endmodule
`endif
