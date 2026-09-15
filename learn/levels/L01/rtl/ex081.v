// L01-ex081  Slice low nibble
// I: a[7:0]
// O: lo[3:0]
// REL: lo=a[3:0]  part-select
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Combinational gate/mux/adder bit: `assign` is a continuous Boolean, synthesized to LUT/gate, not a flop.
// CLK: No clock. `y` tracks inputs in the same timestep (Icarus #1 delay is only TB spacing; Wafer combo settle).
// FAIL: X in → X out; two drivers on `y`; expecting `y` to hold after inputs change; mux select glitch if used as a clock.
// DEBUG: Truth-table two vectors. Wafer ALU lab. GTKWave: a,b,y should be simultaneous.
module l01_ex081 (input [7:0] a, output [3:0] lo);
  assign lo = a[3:0];
endmodule

`ifdef SIM
module tb;
  reg [7:0] a;
  wire [3:0] lo;
  l01_ex081 dut(.a(a),.lo(lo));
  initial begin
    a=8'h5A; #1; if(lo!==4'hA) $fatal;

    $display("L-PASS l01_ex081");
    $finish;
  end
endmodule
`endif
