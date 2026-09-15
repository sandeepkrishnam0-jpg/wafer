// L01-ex030  1:2 demux
// I: sel, d
// O: y0,y1
// REL: selected output gets d, other 0
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Mux is a closed Boolean (`sel?d1:d0` or AND-OR) so exactly one data path drives `y`.
// CLK: No clock. `y` tracks inputs in the same timestep (Icarus #1 delay is only TB spacing; Wafer combo settle).
// FAIL: Both d0 and d1 changing with sel → intermediate glitch. `sel=X` makes `y=X`.
// DEBUG: Truth-table two vectors. Wafer ALU lab. GTKWave: a,b,y should be simultaneous.
module l01_ex030 (input sel, input d, output y0, output y1);
  assign y0 = sel ? 1'b0 : d;
  assign y1 = sel ? d : 1'b0;
endmodule

`ifdef SIM
module tb;
  reg sel,d;
  wire y0,y1;
  l01_ex030 dut(.sel(sel),.d(d),.y0(y0),.y1(y1));
  initial begin
    sel=0; d=1; #1; if(y0!==1 || y1!==0) $fatal;

    $display("L-PASS l01_ex030");
    $finish;
  end
endmodule
`endif
