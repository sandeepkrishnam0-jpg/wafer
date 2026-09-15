// L01-ex029  4:1 mux
// I: sel[1:0], d0..d3
// O: y
// REL: y = d[sel]
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Mux is a closed Boolean (`sel?d1:d0` or AND-OR) so exactly one data path drives `y`.
// CLK: No clock. `y` tracks inputs in the same timestep (Icarus #1 delay is only TB spacing; Wafer combo settle).
// FAIL: Both d0 and d1 changing with sel → intermediate glitch. `sel=X` makes `y=X`.
// DEBUG: Truth-table two vectors. Wafer ALU lab. GTKWave: a,b,y should be simultaneous.
module l01_ex029 (input [1:0] sel, input d0, input d1, input d2, input d3, output y);
  assign y = sel==2'd0 ? d0 : sel==2'd1 ? d1 : sel==2'd2 ? d2 : d3;
endmodule

`ifdef SIM
module tb;
  reg [1:0] sel; reg d0,d1,d2,d3;
  wire y;
  l01_ex029 dut(.sel(sel),.d0(d0),.d1(d1),.d2(d2),.d3(d3),.y(y));
  initial begin
    d0=1;d1=0;d2=0;d3=0; sel=0; #1; if(y!==1) $fatal;

    $display("L-PASS l01_ex029");
    $finish;
  end
endmodule
`endif
