// L01-ex031  2-to-4 decoder
// I: a[1:0]
// O: y[3:0] one-hot
// REL: y[i]=1 iff a==i
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex031 (input [1:0] a, output [3:0] y);
  assign y = 4'b0001 << a;
endmodule

`ifdef SIM
module tb;
  reg [1:0] a;
  wire [3:0] y;
  l01_ex031 dut(.a(a),.y(y));
  initial begin
    a=2'd2; #1; if(y!==4'b0100) $fatal;

    $display("L-PASS l01_ex031");
    $finish;
  end
endmodule
`endif
