// L01-ex077  Arithmetic right shift 1
// I: a[7:0] signed-looking
// O: y
// REL: y={a[7], a[7:1]} keeps sign bit
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Combinational gate/mux/adder bit: `assign` is a continuous Boolean, synthesized to LUT/gate, not a flop.
// CLK: No clock. `y` tracks inputs in the same timestep (Icarus #1 delay is only TB spacing; Wafer combo settle).
// FAIL: X in → X out; two drivers on `y`; expecting `y` to hold after inputs change; mux select glitch if used as a clock.
// DEBUG: Truth-table two vectors. Wafer ALU lab. GTKWave: a,b,y should be simultaneous.
module l01_ex077 (input [7:0] a, output [7:0] y);
  assign y = {a[7], a[7:1]};
endmodule

`ifdef SIM
module tb;
  reg [7:0] a;
  wire [7:0] y;
  l01_ex077 dut(.a(a),.y(y));
  initial begin
    a=8'h80; #1; if(y!==8'hC0) $fatal;

    $display("L-PASS l01_ex077");
    $finish;
  end
endmodule
`endif
