// L01-ex076  Right shift 1 logical
// I: a[7:0]
// O: y, cout
// REL: y=a>>1, cout=a[0]
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Combinational gate/mux/adder bit: `assign` is a continuous Boolean, synthesized to LUT/gate, not a flop.
// CLK: No clock. `y` tracks inputs in the same timestep (Icarus #1 delay is only TB spacing; Wafer combo settle).
// FAIL: X in → X out; two drivers on `y`; expecting `y` to hold after inputs change; mux select glitch if used as a clock.
// DEBUG: Truth-table two vectors. Wafer ALU lab. GTKWave: a,b,y should be simultaneous.
module l01_ex076 (input [7:0] a, output [7:0] y, output cout);
  assign y = {1'b0, a[7:1]};
  assign cout = a[0];
endmodule

`ifdef SIM
module tb;
  reg [7:0] a;
  wire [7:0] y; wire cout;
  l01_ex076 dut(.a(a),.y(y),.cout(cout));
  initial begin
    a=8'h03; #1; if(y!==8'h01 || cout!==1) $fatal;

    $display("L-PASS l01_ex076");
    $finish;
  end
endmodule
`endif
