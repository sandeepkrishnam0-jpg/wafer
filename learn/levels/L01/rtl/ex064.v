// L01-ex064  3-input XOR
// I: a,b,c
// O: y
// REL: odd number of 1s
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Combinational gate/mux/adder bit: `assign` is a continuous Boolean, synthesized to LUT/gate, not a flop.
// CLK: No clock. `y` tracks inputs in the same timestep (Icarus #1 delay is only TB spacing; Wafer combo settle).
// FAIL: Reduction `^d` is XOR of bits; even vs odd parity is `^` vs `~^`. Off-by-one on width.
// DEBUG: Truth-table two vectors. Wafer ALU lab. GTKWave: a,b,y should be simultaneous.
module l01_ex064 (input a, input b, input c, output y);
  assign y = a ^ b ^ c;
endmodule

`ifdef SIM
module tb;
  reg a,b,c;
  wire y;
  l01_ex064 dut(.a(a),.b(b),.c(c),.y(y));
  initial begin
    a=1;b=1;c=1; #1; if(y!==1) $fatal;

    $display("L-PASS l01_ex064");
    $finish;
  end
endmodule
`endif
