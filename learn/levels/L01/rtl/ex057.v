// L01-ex057  AND-reduction 8
// I: a[7:0]
// O: y
// REL: y=1 iff all bits 1
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Combinational gate/mux/adder bit: `assign` is a continuous Boolean, synthesized to LUT/gate, not a flop.
// CLK: No clock. `y` tracks inputs in the same timestep (Icarus #1 delay is only TB spacing; Wafer combo settle).
// FAIL: X in → X out; two drivers on `y`; expecting `y` to hold after inputs change; mux select glitch if used as a clock.
// DEBUG: Truth-table two vectors. Wafer ALU lab. GTKWave: a,b,y should be simultaneous.
module l01_ex057 (input [7:0] a, output y);
  assign y = &a;
endmodule

`ifdef SIM
module tb;
  reg [7:0] a;
  wire y;
  l01_ex057 dut(.a(a),.y(y));
  initial begin
    a=8'hFF; #1; if(y!==1) $fatal;

    $display("L-PASS l01_ex057");
    $finish;
  end
endmodule
`endif
