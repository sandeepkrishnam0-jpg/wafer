// L01-ex080  Concat two nibbles
// I: hi,lo [3:0]
// O: y[7:0]
// REL: y={hi,lo}  — how buses are built
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Combinational gate/mux/adder bit: `assign` is a continuous Boolean, synthesized to LUT/gate, not a flop.
// CLK: No clock. `y` tracks inputs in the same timestep (Icarus #1 delay is only TB spacing; Wafer combo settle).
// FAIL: X in → X out; two drivers on `y`; expecting `y` to hold after inputs change; mux select glitch if used as a clock.
// DEBUG: Truth-table two vectors. Wafer ALU lab. GTKWave: a,b,y should be simultaneous.
module l01_ex080 (input [3:0] hi, input [3:0] lo, output [7:0] y);
  assign y = {hi, lo};
endmodule

`ifdef SIM
module tb;
  reg [3:0] hi,lo;
  wire [7:0] y;
  l01_ex080 dut(.hi(hi),.lo(lo),.y(y));
  initial begin
    hi=4'hA; lo=4'h5; #1; if(y!==8'hA5) $fatal;

    $display("L-PASS l01_ex080");
    $finish;
  end
endmodule
`endif
