// L01-ex028  2:1 mux (AND-OR)
// I: sel, d0, d1
// O: y
// REL: y = (d0&~sel)|(d1&sel)  — same as mux
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex028 (input sel, input d0, input d1, output y);
  assign y = (d0 & ~sel) | (d1 & sel);
endmodule

`ifdef SIM
module tb;
  reg sel,d0,d1;
  wire y;
  l01_ex028 dut(.sel(sel),.d0(d0),.d1(d1),.y(y));
  initial begin
    sel=0; d0=1; d1=0; #1; if(y!==1) $fatal;

    $display("L-PASS l01_ex028");
    $finish;
  end
endmodule
`endif
