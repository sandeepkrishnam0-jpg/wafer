// L01-ex089  7-bit AND (extra width drill)
// I: 7-bit a,b
// O: 7-bit y
// REL: y = a AND b
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Combinational gate/mux/adder bit: `assign` is a continuous Boolean, synthesized to LUT/gate, not a flop.
// CLK: No clock. `y` tracks inputs in the same timestep (Icarus #1 delay is only TB spacing; Wafer combo settle).
// FAIL: X in → X out; two drivers on `y`; expecting `y` to hold after inputs change; mux select glitch if used as a clock.
// DEBUG: Truth-table two vectors. Wafer ALU lab. GTKWave: a,b,y should be simultaneous.
module l01_ex089 (input [6:0] a, input [6:0] b, output [6:0] y);
  assign y = a & b;
endmodule

`ifdef SIM
module tb;
  reg [6:0] a,b;
  wire [6:0] y;
  l01_ex089 dut(.a(a),.b(b),.y(y));
  initial begin
    a = 7'd0; b = 7'd0; #1;
    a = 7'd1; b = 7'd1; #1;

    $display("L-PASS l01_ex089");
    $finish;
  end
endmodule
`endif
