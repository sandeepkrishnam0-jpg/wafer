// L01-ex071  Is power-of-two
// I: a[7:0]
// O: y
// REL: y=1 iff a is 0,1,2,4,... (here 1 bit set, not 0)
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex071 (input [7:0] a, output y);
  assign y = (a != 0) && ((a & (a-8'd1)) == 0);
endmodule

`ifdef SIM
module tb;
  reg [7:0] a;
  wire y;
  l01_ex071 dut(.a(a),.y(y));
  initial begin
    a=8'd8; #1; if(y!==1) $fatal;

    $display("L-PASS l01_ex071");
    $finish;
  end
endmodule
`endif
