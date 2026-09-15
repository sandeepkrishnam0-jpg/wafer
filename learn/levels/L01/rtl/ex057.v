// L01-ex057  AND-reduction 8
// I: a[7:0]
// O: y
// REL: y=1 iff all bits 1
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex057 (input [7:0] a, output y);
  assign y = &a;
endmodule

`ifdef SIM
module tb;
  reg [7:0] a;
  wire y;
  l01_ex057 dut(.a(a),.y(y));
  initial begin
    a=8'hFF; #1; if(y!==1) $fatal;

    $display("L-PASS l01_ex057");
    $finish;
  end
endmodule
`endif
