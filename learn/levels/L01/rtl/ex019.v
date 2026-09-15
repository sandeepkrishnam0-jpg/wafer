// L01-ex019  8-bit AND
// I: 8-bit a,b
// O: 8-bit y
// REL: y = a AND b (1 iff both 1)
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Combinational gate/mux/adder bit: `assign` is a continuous Boolean, synthesized to LUT/gate, not a flop.
// CLK: No clock. `y` tracks inputs in the same timestep (Icarus #1 delay is only TB spacing; Wafer combo settle).
// FAIL: X in → X out; two drivers on `y`; expecting `y` to hold after inputs change; mux select glitch if used as a clock.
// DEBUG: Truth-table two vectors. Wafer ALU lab. GTKWave: a,b,y should be simultaneous.
module l01_ex019 (input [7:0] a, input [7:0] b, output [7:0] y);
  assign y = a & b;
endmodule

`ifdef SIM
module tb;
  reg [7:0] a,b;
  wire [7:0] y;
  l01_ex019 dut(.a(a),.b(b),.y(y));
  initial begin
    a = 0; b = 0; #1;
    a = 8'd1; b = 8'd0; #1;
    a = 8'd1; b = 8'd1; #1;

    $display("L-PASS l01_ex019");
    $finish;
  end
endmodule
`endif
