// L01-ex049  Tri-state lookalike
// I: oe, d
// O: y
// REL: y = oe ? d : 1'bz  (Icarus Z; FPGA uses mux)
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Mux is a closed Boolean (`sel?d1:d0` or AND-OR) so exactly one data path drives `y`.
// CLK: No clock. `y` tracks inputs in the same timestep (Icarus #1 delay is only TB spacing; Wafer combo settle).
// FAIL: Both d0 and d1 changing with sel → intermediate glitch. `sel=X` makes `y=X`.
// DEBUG: Truth-table two vectors. Wafer ALU lab. GTKWave: a,b,y should be simultaneous.
module l01_ex049 (input oe, input d, output y);
  assign y = oe ? d : 1'bz;
endmodule

`ifdef SIM
module tb;
  reg oe,d;
  wire y;
  l01_ex049 dut(.oe(oe),.d(d),.y(y));
  initial begin
    oe=1; d=1; #1; if(y!==1) $fatal;
    oe=0; #1;

    $display("L-PASS l01_ex049");
    $finish;
  end
endmodule
`endif
