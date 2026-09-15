// L01-ex025  Inverter
// I: 1-bit a
// O: 1-bit y
// REL: y = ~a
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex025 (input a, output y);
  assign y = ~a;
endmodule

`ifdef SIM
module tb;
  reg a;
  wire y;
  l01_ex025 dut(.a(a),.y(y));
  initial begin
    a = 0; #1; if(y!==1) $fatal; a=1; #1; if(y!==0) $fatal;

    $display("L-PASS l01_ex025");
    $finish;
  end
endmodule
`endif
