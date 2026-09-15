// L01-ex031  2-to-4 decoder
// I: a[1:0]
// O: y[3:0] one-hot
// REL: y[i]=1 iff a==i
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Decoder is a shifted one-hot; mutually exclusive outputs.
// CLK: No clock. `y` tracks inputs in the same timestep (Icarus #1 delay is only TB spacing; Wafer combo settle).
// FAIL: If `a` is X, `y` is X (not 'all zero'). Enable=0 must force all 0.
// DEBUG: Truth-table two vectors. Wafer ALU lab. GTKWave: a,b,y should be simultaneous.
module l01_ex031 (input [1:0] a, output [3:0] y);
  assign y = 4'b0001 << a;
endmodule

`ifdef SIM
module tb;
  reg [1:0] a;
  wire [3:0] y;
  l01_ex031 dut(.a(a),.y(y));
  initial begin
    a=2'd2; #1; if(y!==4'b0100) $fatal;

    $display("L-PASS l01_ex031");
    $finish;
  end
endmodule
`endif
