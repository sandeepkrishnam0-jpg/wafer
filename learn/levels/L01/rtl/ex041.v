// L01-ex041  XOR from NAND only
// I: a,b
// O: y
// REL: y=(a NAND (a NAND b)) NAND (b NAND (a NAND b))
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex041 (input a, input b, output y);
  wire n1, n2, n3;
  assign n1 = ~(a & b);
  assign n2 = ~(a & n1);
  assign n3 = ~(b & n1);
  assign y  = ~(n2 & n3);
endmodule

`ifdef SIM
module tb;
  reg a,b;
  wire y;
  l01_ex041 dut(.a(a),.b(b),.y(y));
  initial begin
    a=1;b=0; #1; if(y!==1) $fatal;

    $display("L-PASS l01_ex041");
    $finish;
  end
endmodule
`endif
