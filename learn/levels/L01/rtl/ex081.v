// L01-ex081  Slice low nibble
// I: a[7:0]
// O: lo[3:0]
// REL: lo=a[3:0]  part-select
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex081 (input [7:0] a, output [3:0] lo);
  assign lo = a[3:0];
endmodule

`ifdef SIM
module tb;
  reg [7:0] a;
  wire [3:0] lo;
  l01_ex081 dut(.a(a),.lo(lo));
  initial begin
    a=8'h5A; #1; if(lo!==4'hA) $fatal;

    $display("L-PASS l01_ex081");
    $finish;
  end
endmodule
`endif
