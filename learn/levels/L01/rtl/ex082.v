// L01-ex082  Compare to constant 0xA5
// I: a[7:0]
// O: hit
// REL: hit iff a==0xA5 (PicoSoC GPIO magic)
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex082 (input [7:0] a, output hit);
  assign hit = (a == 8'hA5);
endmodule

`ifdef SIM
module tb;
  reg [7:0] a;
  wire hit;
  l01_ex082 dut(.a(a),.hit(hit));
  initial begin
    a=8'hA5; #1; if(hit!==1) $fatal;

    $display("L-PASS l01_ex082");
    $finish;
  end
endmodule
`endif
