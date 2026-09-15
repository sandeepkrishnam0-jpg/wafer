// L02-ex040  Population count 8
// I: a[7:0]
// O: c[3:0]
// REL: count ones — Hamming weight
// RUN: icarus, verilator, wafer
// WAFER: alu
module l02_ex040 (input [7:0] a, output [3:0] c);
  assign c = a[0]+a[1]+a[2]+a[3]+a[4]+a[5]+a[6]+a[7];
endmodule

`ifdef SIM
module tb;
  reg [7:0] a;
  wire [3:0] c;
  l02_ex040 dut(.a(a),.c(c));
  initial begin
    a=8'hFF; #1; if(c!==4'd8) $fatal;

    $display("L-PASS l02_ex040");
    $finish;
  end
endmodule
`endif
