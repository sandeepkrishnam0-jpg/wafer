// L01-ex072  Clamp to 0..9 (BCD digit)
// I: a[3:0]
// O: d
// REL: d=a if a<=9 else 9
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex072 (input [3:0] a, output [3:0] d);
  assign d = (a > 4'd9) ? 4'd9 : a;
endmodule

`ifdef SIM
module tb;
  reg [3:0] a;
  wire [3:0] d;
  l01_ex072 dut(.a(a),.d(d));
  initial begin
    a=4'd12; #1; if(d!==4'd9) $fatal;

    $display("L-PASS l01_ex072");
    $finish;
  end
endmodule
`endif
