// L01-ex055  Saturating increment 4
// I: a
// O: y
// REL: y = min(a+1, 15)
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Combinational gate/mux/adder bit: `assign` is a continuous Boolean, synthesized to LUT/gate, not a flop.
// CLK: No clock. `y` tracks inputs in the same timestep (Icarus #1 delay is only TB spacing; Wafer combo settle).
// FAIL: X in → X out; two drivers on `y`; expecting `y` to hold after inputs change; mux select glitch if used as a clock.
// DEBUG: Truth-table two vectors. Wafer ALU lab. GTKWave: a,b,y should be simultaneous.
module l01_ex055 (input [3:0] a, output [3:0] y);
  assign y = (a == 4'hF) ? a : a + 4'd1;
endmodule

`ifdef SIM
module tb;
  reg [3:0] a;
  wire [3:0] y;
  l01_ex055 dut(.a(a),.y(y));
  initial begin
    a=4'hF; #1; if(y!==4'hF) $fatal;

    $display("L-PASS l01_ex055");
    $finish;
  end
endmodule
`endif
