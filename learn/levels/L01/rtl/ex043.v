// L01-ex043  Odd parity 8
// I: d[7:0]
// O: p
// REL: p = ~(XOR bits)
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Combinational gate/mux/adder bit: `assign` is a continuous Boolean, synthesized to LUT/gate, not a flop.
// CLK: No clock. `y` tracks inputs in the same timestep (Icarus #1 delay is only TB spacing; Wafer combo settle).
// FAIL: Reduction `^d` is XOR of bits; even vs odd parity is `^` vs `~^`. Off-by-one on width.
// DEBUG: Truth-table two vectors. Wafer ALU lab. GTKWave: a,b,y should be simultaneous.
module l01_ex043 (input [7:0] d, output p);
  assign p = ~^d;
endmodule

`ifdef SIM
module tb;
  reg [7:0] d;
  wire p;
  l01_ex043 dut(.d(d),.p(p));
  initial begin
    d=8'h01; #1; if(p!==0) $fatal;

    $display("L-PASS l01_ex043");
    $finish;
  end
endmodule
`endif
