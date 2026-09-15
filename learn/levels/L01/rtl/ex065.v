// L01-ex065  Inverter chain 3 (combo delay teaching)
// I: a
// O: y
// REL: y=~a still (odd inversions)
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex065 (input a, output y);
  wire n1, n2;
  assign n1 = ~a;
  assign n2 = ~n1;
  assign y  = ~n2;
endmodule

`ifdef SIM
module tb;
  reg a;
  wire y;
  l01_ex065 dut(.a(a),.y(y));
  initial begin
    a=0; #1; if(y!==1) $fatal;

    $display("L-PASS l01_ex065");
    $finish;
  end
endmodule
`endif
