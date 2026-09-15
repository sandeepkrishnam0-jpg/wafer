// L01-ex033  4-to-2 encoder
// I: one-hot d[3:0]
// O: a[1:0]
// REL: index of the 1 (priority to high)
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex033 (input [3:0] d, output [1:0] a);
  assign a = d[3] ? 2'd3 : d[2] ? 2'd2 : d[1] ? 2'd1 : 2'd0;
endmodule

`ifdef SIM
module tb;
  reg [3:0] d;
  wire [1:0] a;
  l01_ex033 dut(.d(d),.a(a));
  initial begin
    d=4'b0100; #1; if(a!==2'd2) $fatal;

    $display("L-PASS l01_ex033");
    $finish;
  end
endmodule
`endif
