// L01-ex053  Nibble swap
// I: a[7:0]
// O: y[7:0]
// REL: y = {a[3:0], a[7:4]}
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex053 (input [7:0] a, output [7:0] y);
  assign y = {a[3:0], a[7:4]};
endmodule

`ifdef SIM
module tb;
  reg [7:0] a;
  wire [7:0] y;
  l01_ex053 dut(.a(a),.y(y));
  initial begin
    a=8'hA5; #1; if(y!==8'h5A) $fatal;

    $display("L-PASS l01_ex053");
    $finish;
  end
endmodule
`endif
