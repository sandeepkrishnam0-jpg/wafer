// L01-ex042  Even parity 4
// I: d[3:0]
// O: p
// REL: p = XOR of all bits (even parity bit)
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex042 (input [3:0] d, output p);
  assign p = ^d;
endmodule

`ifdef SIM
module tb;
  reg [3:0] d;
  wire p;
  l01_ex042 dut(.d(d),.p(p));
  initial begin
    d=4'b1110; #1; if(p!==1) $fatal;

    $display("L-PASS l01_ex042");
    $finish;
  end
endmodule
`endif
