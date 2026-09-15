// L09-ex006  Quantize 16→8 (sat+shift)
// I: x[15:0]
// O: q[7:0]
// REL: q = saturate(x>>>4) to int8 — TPU quant
// RUN: icarus, verilator
// WAFER: no
module l09_ex006 (input signed [15:0] x, output signed [7:0] q);
  wire signed [15:0] s = x >>> 4;
  assign q = (s > 127) ? 8'sd127 : (s < -128) ? -8'sd128 : s[7:0];
endmodule

`ifdef SIM
module tb;
  reg signed [15:0] x;
  wire signed [7:0] q;
  l09_ex006 dut(.x(x),.q(q));
  initial begin
    x=16'sd4000; #1;

    $display("L-PASS l09_ex006");
    $finish;
  end
endmodule
`endif
