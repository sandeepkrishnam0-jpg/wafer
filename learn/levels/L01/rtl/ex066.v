// L01-ex066  Mux with enable (4:1 + oe)
// I: sel, d[3:0], oe
// O: y
// REL: y=d[sel] if oe else 0
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Mux is a closed Boolean (`sel?d1:d0` or AND-OR) so exactly one data path drives `y`.
// CLK: No clock. `y` tracks inputs in the same timestep (Icarus #1 delay is only TB spacing; Wafer combo settle).
// FAIL: Both d0 and d1 changing with sel → intermediate glitch. `sel=X` makes `y=X`.
// DEBUG: Truth-table two vectors. Wafer ALU lab. GTKWave: a,b,y should be simultaneous.
module l01_ex066 (input [1:0] sel, input [3:0] d, input oe, output y);
  wire m;
  assign m = d[sel];
  assign y = oe ? m : 1'b0;
endmodule

`ifdef SIM
module tb;
  reg [1:0] sel; reg [3:0] d; reg oe;
  wire y;
  l01_ex066 dut(.sel(sel),.d(d),.oe(oe),.y(y));
  initial begin
    d=4'b0100; sel=2'd2; oe=1; #1; if(y!==1) $fatal;

    $display("L-PASS l01_ex066");
    $finish;
  end
endmodule
`endif
