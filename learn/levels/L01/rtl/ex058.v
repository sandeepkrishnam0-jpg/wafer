// L01-ex058  OR-reduction 8
// I: a[7:0]
// O: y
// REL: y=1 iff any bit 1
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex058 (input [7:0] a, output y);
  assign y = |a;
endmodule

`ifdef SIM
module tb;
  reg [7:0] a;
  wire y;
  l01_ex058 dut(.a(a),.y(y));
  initial begin
    a=8'h00; #1; if(y!==0) $fatal;

    $display("L-PASS l01_ex058");
    $finish;
  end
endmodule
`endif
