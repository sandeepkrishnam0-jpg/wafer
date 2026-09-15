// L01-ex062  Carry-less AND-OR tree
// I: a,b,c,d
// O: y
// REL: y=(a&b)|(c&d)
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex062 (input a, input b, input c, input d, output y);
  assign y = (a & b) | (c & d);
endmodule

`ifdef SIM
module tb;
  reg a,b,c,d;
  wire y;
  l01_ex062 dut(.a(a),.b(b),.c(c),.d(d),.y(y));
  initial begin
    a=1;b=0;c=1;d=1; #1; if(y!==1) $fatal;

    $display("L-PASS l01_ex062");
    $finish;
  end
endmodule
`endif
