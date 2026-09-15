// L01-ex027  2:1 mux (ternary)
// I: sel, d0, d1
// O: y
// REL: y = sel ? d1 : d0
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Mux is a closed Boolean (`sel?d1:d0` or AND-OR) so exactly one data path drives `y`.
// CLK: No clock. `y` tracks inputs in the same timestep (Icarus #1 delay is only TB spacing; Wafer combo settle).
// FAIL: Both d0 and d1 changing with sel → intermediate glitch. `sel=X` makes `y=X`.
// DEBUG: Truth-table two vectors. Wafer ALU lab. GTKWave: a,b,y should be simultaneous.
module l01_ex027 (input sel, input d0, input d1, output y);
  assign y = sel ? d1 : d0;
endmodule

`ifdef SIM
module tb;
  reg sel,d0,d1;
  wire y;
  l01_ex027 dut(.sel(sel),.d0(d0),.d1(d1),.y(y));
  initial begin
    sel=0; d0=1; d1=0; #1; if(y!==1) $fatal;
    sel=1; #1; if(y!==0) $fatal;

    $display("L-PASS l01_ex027");
    $finish;
  end
endmodule
`endif
