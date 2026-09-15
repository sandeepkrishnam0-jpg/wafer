// L01-ex034  Priority encoder 8-to-3
// I: d[7:0]
// O: a[2:0], valid
// REL: highest set bit index
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Combinational gate/mux/adder bit: `assign` is a continuous Boolean, synthesized to LUT/gate, not a flop.
// CLK: No clock. `y` tracks inputs in the same timestep (Icarus #1 delay is only TB spacing; Wafer combo settle).
// FAIL: X in → X out; two drivers on `y`; expecting `y` to hold after inputs change; mux select glitch if used as a clock.
// DEBUG: Truth-table two vectors. Wafer ALU lab. GTKWave: a,b,y should be simultaneous.
module l01_ex034 (input [7:0] d, output [2:0] a, output valid);
  assign valid = |d;
  assign a = d[7]?3'd7:d[6]?3'd6:d[5]?3'd5:d[4]?3'd4:
             d[3]?3'd3:d[2]?3'd2:d[1]?3'd1:3'd0;
endmodule

`ifdef SIM
module tb;
  reg [7:0] d;
  wire [2:0] a; wire valid;
  l01_ex034 dut(.d(d),.a(a),.valid(valid));
  initial begin
    d=8'b0010_0000; #1; if(a!==3'd5 || valid!==1) $fatal;

    $display("L-PASS l01_ex034");
    $finish;
  end
endmodule
`endif
