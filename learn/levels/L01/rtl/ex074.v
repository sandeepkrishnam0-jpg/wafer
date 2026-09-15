// L01-ex074  Bitwise NOT 8
// I: a[7:0]
// O: y
// REL: y = ~a
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex074 (input [7:0] a, output [7:0] y);
  assign y = ~a;
endmodule

`ifdef SIM
module tb;
  reg [7:0] a;
  wire [7:0] y;
  l01_ex074 dut(.a(a),.y(y));
  initial begin
    a=8'h00; #1; if(y!==8'hFF) $fatal;

    $display("L-PASS l01_ex074");
    $finish;
  end
endmodule
`endif
