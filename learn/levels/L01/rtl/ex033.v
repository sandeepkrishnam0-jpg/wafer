// L01-ex033  4-to-2 encoder
// I: one-hot d[3:0]
// O: a[1:0]
// REL: index of the 1 (priority to high)
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Combinational gate/mux/adder bit: `assign` is a continuous Boolean, synthesized to LUT/gate, not a flop.
// CLK: No clock. `y` tracks inputs in the same timestep (Icarus #1 delay is only TB spacing; Wafer combo settle).
// FAIL: X in → X out; two drivers on `y`; expecting `y` to hold after inputs change; mux select glitch if used as a clock.
// DEBUG: Truth-table two vectors. Wafer ALU lab. GTKWave: a,b,y should be simultaneous.
module l01_ex033 (input [3:0] d, output [1:0] a);
  assign a = d[3] ? 2'd3 : d[2] ? 2'd2 : d[1] ? 2'd1 : 2'd0;
endmodule

`ifdef SIM
module tb;
  reg [3:0] d;
  wire [1:0] a;
  l01_ex033 dut(.d(d),.a(a));
  initial begin
    d=4'b0100; #1; if(a!==2'd2) $fatal;

    $display("L-PASS l01_ex033");
    $finish;
  end
endmodule
`endif
