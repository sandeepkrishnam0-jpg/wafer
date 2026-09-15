// L01-ex056  Thermometer 3-to-7
// I: a[2:0]
// O: t[6:0]
// REL: t has a ones from LSB (thermometer code)
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Combinational gate/mux/adder bit: `assign` is a continuous Boolean, synthesized to LUT/gate, not a flop.
// CLK: No clock. `y` tracks inputs in the same timestep (Icarus #1 delay is only TB spacing; Wafer combo settle).
// FAIL: X in → X out; two drivers on `y`; expecting `y` to hold after inputs change; mux select glitch if used as a clock.
// DEBUG: Truth-table two vectors. Wafer ALU lab. GTKWave: a,b,y should be simultaneous.
module l01_ex056 (input [2:0] a, output [6:0] t);
  assign t = (7'b0000001 << a) - 7'd1;
endmodule

`ifdef SIM
module tb;
  reg [2:0] a;
  wire [6:0] t;
  l01_ex056 dut(.a(a),.t(t));
  initial begin
    a=3'd3; #1; if(t!==7'b0000111) $fatal;

    $display("L-PASS l01_ex056");
    $finish;
  end
endmodule
`endif
