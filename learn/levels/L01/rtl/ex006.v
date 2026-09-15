// L01-ex006  1-bit XNOR
// I: 1-bit a,b
// O: 1-bit y
// REL: y = a XNOR b (1 if inputs equal)
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex006 (input a, input b, output y);
  assign y = ~(a ^ b);
endmodule

`ifdef SIM
module tb;
  reg a,b;
  wire y;
  l01_ex006 dut(.a(a),.b(b),.y(y));
  initial begin
    a = 0; b = 0; #1;
    a = 1'd1; b = 1'd0; #1;
    a = 1'd1; b = 1'd1; #1;

    $display("L-PASS l01_ex006");
    $finish;
  end
endmodule
`endif
