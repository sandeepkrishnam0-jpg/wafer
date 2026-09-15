// L01-ex039  AOI21
// I: a,b,c
// O: y
// REL: y = ~((a&b)|c)
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex039 (input a, input b, input c, output y);
  assign y = ~((a & b) | c);
endmodule

`ifdef SIM
module tb;
  reg a,b,c;
  wire y;
  l01_ex039 dut(.a(a),.b(b),.c(c),.y(y));
  initial begin
    a=1;b=1;c=0; #1; if(y!==0) $fatal;

    $display("L-PASS l01_ex039");
    $finish;
  end
endmodule
`endif
