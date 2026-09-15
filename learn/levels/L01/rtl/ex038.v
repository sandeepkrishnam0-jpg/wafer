// L01-ex038  Majority of 3
// I: a,b,c
// O: y
// REL: y=1 if at least two inputs 1
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex038 (input a, input b, input c, output y);
  assign y = (a&b) | (b&c) | (a&c);
endmodule

`ifdef SIM
module tb;
  reg a,b,c;
  wire y;
  l01_ex038 dut(.a(a),.b(b),.c(c),.y(y));
  initial begin
    a=1;b=1;c=0; #1; if(y!==1) $fatal;

    $display("L-PASS l01_ex038");
    $finish;
  end
endmodule
`endif
