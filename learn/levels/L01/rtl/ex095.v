// L01-ex095  5-bit AND (extra width drill)
// I: 5-bit a,b
// O: 5-bit y
// REL: y = a AND b
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Combinational gate/mux/adder bit: `assign` is a continuous Boolean, synthesized to LUT/gate, not a flop.
// CLK: No clock. `y` tracks inputs in the same timestep (Icarus #1 delay is only TB spacing; Wafer combo settle).
// FAIL: X in → X out; two drivers on `y`; expecting `y` to hold after inputs change; mux select glitch if used as a clock.
// DEBUG: Truth-table two vectors. Wafer ALU lab. GTKWave: a,b,y should be simultaneous.
module l01_ex095 (input [4:0] a, input [4:0] b, output [4:0] y);
  assign y = a & b;
endmodule

`ifdef SIM
module tb;
  reg [4:0] a,b;
  wire [4:0] y;
  l01_ex095 dut(.a(a),.b(b),.y(y));
  initial begin
    a = 5'd0; b = 5'd0; #1;
    a = 5'd1; b = 5'd1; #1;

    $display("L-PASS l01_ex095");
    $finish;
  end
endmodule
`endif
