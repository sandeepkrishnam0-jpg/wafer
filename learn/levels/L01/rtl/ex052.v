// L01-ex052  Bit reverse 8
// I: a[7:0]
// O: y[7:0]
// REL: y[i] = a[7-i]
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex052 (input [7:0] a, output [7:0] y);
  assign y = {a[0],a[1],a[2],a[3],a[4],a[5],a[6],a[7]};
endmodule

`ifdef SIM
module tb;
  reg [7:0] a;
  wire [7:0] y;
  l01_ex052 dut(.a(a),.y(y));
  initial begin
    a=8'b1000_0001; #1; if(y!==8'b1000_0001) $fatal;

    $display("L-PASS l01_ex052");
    $finish;
  end
endmodule
`endif
