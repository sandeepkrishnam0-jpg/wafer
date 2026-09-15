// L01-ex078  Rotate left 1
// I: a[7:0]
// O: y
// REL: y={a[6:0], a[7]}
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex078 (input [7:0] a, output [7:0] y);
  assign y = {a[6:0], a[7]};
endmodule

`ifdef SIM
module tb;
  reg [7:0] a;
  wire [7:0] y;
  l01_ex078 dut(.a(a),.y(y));
  initial begin
    a=8'h80; #1; if(y!==8'h01) $fatal;

    $display("L-PASS l01_ex078");
    $finish;
  end
endmodule
`endif
