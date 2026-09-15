// L01-ex064  3-input XOR
// I: a,b,c
// O: y
// REL: odd number of 1s
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex064 (input a, input b, input c, output y);
  assign y = a ^ b ^ c;
endmodule

`ifdef SIM
module tb;
  reg a,b,c;
  wire y;
  l01_ex064 dut(.a(a),.b(b),.c(c),.y(y));
  initial begin
    a=1;b=1;c=1; #1; if(y!==1) $fatal;

    $display("L-PASS l01_ex064");
    $finish;
  end
endmodule
`endif
