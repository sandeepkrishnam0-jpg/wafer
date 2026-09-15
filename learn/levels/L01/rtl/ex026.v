// L01-ex026  Buffer / identity
// I: 1-bit a
// O: 1-bit y
// REL: y = a (drive strength unchanged in RTL)
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex026 (input a, output y);
  assign y = a;
endmodule

`ifdef SIM
module tb;
  reg a;
  wire y;
  l01_ex026 dut(.a(a),.y(y));
  initial begin
    a = 1; #1; if(y!==1) $fatal;

    $display("L-PASS l01_ex026");
    $finish;
  end
endmodule
`endif
