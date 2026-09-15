// L01-ex075  Left shift 1 (combo)
// I: a[7:0]
// O: y, cout
// REL: y=a<<1, cout=a[7]
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Combinational gate/mux/adder bit: `assign` is a continuous Boolean, synthesized to LUT/gate, not a flop.
// CLK: No clock. `y` tracks inputs in the same timestep (Icarus #1 delay is only TB spacing; Wafer combo settle).
// FAIL: X in → X out; two drivers on `y`; expecting `y` to hold after inputs change; mux select glitch if used as a clock.
// DEBUG: Truth-table two vectors. Wafer ALU lab. GTKWave: a,b,y should be simultaneous.
module l01_ex075 (input [7:0] a, output [7:0] y, output cout);
  assign y = {a[6:0], 1'b0};
  assign cout = a[7];
endmodule

`ifdef SIM
module tb;
  reg [7:0] a;
  wire [7:0] y; wire cout;
  l01_ex075 dut(.a(a),.y(y),.cout(cout));
  initial begin
    a=8'h81; #1; if(y!==8'h02 || cout!==1) $fatal;

    $display("L-PASS l01_ex075");
    $finish;
  end
endmodule
`endif
