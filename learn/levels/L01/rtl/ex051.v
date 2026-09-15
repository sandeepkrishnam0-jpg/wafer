// L01-ex051  Population count 4
// I: d[3:0]
// O: c[2:0]
// REL: c = number of 1s
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Combinational gate/mux/adder bit: `assign` is a continuous Boolean, synthesized to LUT/gate, not a flop.
// CLK: No clock. `y` tracks inputs in the same timestep (Icarus #1 delay is only TB spacing; Wafer combo settle).
// FAIL: X in → X out; two drivers on `y`; expecting `y` to hold after inputs change; mux select glitch if used as a clock.
// DEBUG: Truth-table two vectors. Wafer ALU lab. GTKWave: a,b,y should be simultaneous.
module l01_ex051 (input [3:0] d, output [2:0] c);
  assign c = d[0]+d[1]+d[2]+d[3];
endmodule

`ifdef SIM
module tb;
  reg [3:0] d;
  wire [2:0] c;
  l01_ex051 dut(.d(d),.c(c));
  initial begin
    d=4'b1101; #1; if(c!==3'd3) $fatal;

    $display("L-PASS l01_ex051");
    $finish;
  end
endmodule
`endif
