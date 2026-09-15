// L01-ex082  Compare to constant 0xA5
// I: a[7:0]
// O: hit
// REL: hit iff a==0xA5 (PicoSoC GPIO magic)
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Combinational gate/mux/adder bit: `assign` is a continuous Boolean, synthesized to LUT/gate, not a flop.
// CLK: No clock. `y` tracks inputs in the same timestep (Icarus #1 delay is only TB spacing; Wafer combo settle).
// FAIL: X in → X out; two drivers on `y`; expecting `y` to hold after inputs change; mux select glitch if used as a clock.
// DEBUG: Truth-table two vectors. Wafer ALU lab. GTKWave: a,b,y should be simultaneous.
module l01_ex082 (input [7:0] a, output hit);
  assign hit = (a == 8'hA5);
endmodule

`ifdef SIM
module tb;
  reg [7:0] a;
  wire hit;
  l01_ex082 dut(.a(a),.hit(hit));
  initial begin
    a=8'hA5; #1; if(hit!==1) $fatal;

    $display("L-PASS l01_ex082");
    $finish;
  end
endmodule
`endif
