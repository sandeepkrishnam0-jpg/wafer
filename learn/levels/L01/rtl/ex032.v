// L01-ex032  3-to-8 decoder
// I: a[2:0]
// O: y[7:0] one-hot
// REL: y[i]=1 iff a==i
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex032 (input [2:0] a, output [7:0] y);
  assign y = 8'b00000001 << a;
endmodule

`ifdef SIM
module tb;
  reg [2:0] a;
  wire [7:0] y;
  l01_ex032 dut(.a(a),.y(y));
  initial begin
    a=3'd3; #1; if(y!==8'h08) $fatal;

    $display("L-PASS l01_ex032");
    $finish;
  end
endmodule
`endif
