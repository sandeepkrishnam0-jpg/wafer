// L01-ex005  1-bit XOR
// I: 1-bit a,b
// O: 1-bit y
// REL: y = a XOR b (1 if inputs differ)
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Combinational gate/mux/adder bit: `assign` is a continuous Boolean, synthesized to LUT/gate, not a flop.
// CLK: No clock. `y` tracks inputs in the same timestep (Icarus #1 delay is only TB spacing; Wafer combo settle).
// FAIL: Reduction `^d` is XOR of bits; even vs odd parity is `^` vs `~^`. Off-by-one on width.
// DEBUG: Truth-table two vectors. Wafer ALU lab. GTKWave: a,b,y should be simultaneous.
module l01_ex005 (input a, input b, output y);
  assign y = a ^ b;
endmodule

`ifdef SIM
module tb;
  reg a,b;
  wire y;
  l01_ex005 dut(.a(a),.b(b),.y(y));
  initial begin
    a = 0; b = 0; #1;
    a = 1'd1; b = 1'd0; #1;
    a = 1'd1; b = 1'd1; #1;

    $display("L-PASS l01_ex005");
    $finish;
  end
endmodule
`endif
