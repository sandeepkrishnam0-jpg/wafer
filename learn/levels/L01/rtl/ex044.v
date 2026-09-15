// L01-ex044  Equality 4-bit
// I: a,b [3:0]
// O: eq
// REL: eq=1 iff a==b
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex044 (input [3:0] a, input [3:0] b, output eq);
  assign eq = (a == b);
endmodule

`ifdef SIM
module tb;
  reg [3:0] a,b;
  wire eq;
  l01_ex044 dut(.a(a),.b(b),.eq(eq));
  initial begin
    a=4'd5; b=4'd5; #1; if(eq!==1) $fatal;

    $display("L-PASS l01_ex044");
    $finish;
  end
endmodule
`endif
