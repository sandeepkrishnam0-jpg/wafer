// L01-ex083  Generate even/odd flag
// I: a[7:0]
// O: odd
// REL: odd = a[0]  LSB is even/odd for unsigned
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex083 (input [7:0] a, output odd);
  assign odd = a[0];
endmodule

`ifdef SIM
module tb;
  reg [7:0] a;
  wire odd;
  l01_ex083 dut(.a(a),.odd(odd));
  initial begin
    a=8'd7; #1; if(odd!==1) $fatal;

    $display("L-PASS l01_ex083");
    $finish;
  end
endmodule
`endif
