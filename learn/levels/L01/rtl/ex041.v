// L01-ex041  XOR from NAND only
// I: a,b
// O: y
// REL: y=(a NAND (a NAND b)) NAND (b NAND (a NAND b))
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Combinational gate/mux/adder bit: `assign` is a continuous Boolean, synthesized to LUT/gate, not a flop.
// CLK: No clock. `y` tracks inputs in the same timestep (Icarus #1 delay is only TB spacing; Wafer combo settle).
// FAIL: Reduction `^d` is XOR of bits; even vs odd parity is `^` vs `~^`. Off-by-one on width.
// DEBUG: Truth-table two vectors. Wafer ALU lab. GTKWave: a,b,y should be simultaneous.
module l01_ex041 (input a, input b, output y);
  wire n1, n2, n3;
  assign n1 = ~(a & b);
  assign n2 = ~(a & n1);
  assign n3 = ~(b & n1);
  assign y  = ~(n2 & n3);
endmodule

`ifdef SIM
module tb;
  reg a,b;
  wire y;
  l01_ex041 dut(.a(a),.b(b),.y(y));
  initial begin
    a=1;b=0; #1; if(y!==1) $fatal;

    $display("L-PASS l01_ex041");
    $finish;
  end
endmodule
`endif
