// L01-ex071  Is power-of-two
// I: a[7:0]
// O: y
// REL: y=1 iff a is 0,1,2,4,... (here 1 bit set, not 0)
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Combinational gate/mux/adder bit: `assign` is a continuous Boolean, synthesized to LUT/gate, not a flop.
// CLK: No clock. `y` tracks inputs in the same timestep (Icarus #1 delay is only TB spacing; Wafer combo settle).
// FAIL: X in → X out; two drivers on `y`; expecting `y` to hold after inputs change; mux select glitch if used as a clock.
// DEBUG: Truth-table two vectors. Wafer ALU lab. GTKWave: a,b,y should be simultaneous.
module l01_ex071 (input [7:0] a, output y);
  assign y = (a != 0) && ((a & (a-8'd1)) == 0);
endmodule

`ifdef SIM
module tb;
  reg [7:0] a;
  wire y;
  l01_ex071 dut(.a(a),.y(y));
  initial begin
    a=8'd8; #1; if(y!==1) $fatal;

    $display("L-PASS l01_ex071");
    $finish;
  end
endmodule
`endif
