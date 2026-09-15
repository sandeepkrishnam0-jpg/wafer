// L01-ex067  Decoder with enable
// I: a[1:0], en
// O: y[3:0]
// REL: one-hot if en else 0
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Decoder is a shifted one-hot; mutually exclusive outputs.
// CLK: No clock. `y` tracks inputs in the same timestep (Icarus #1 delay is only TB spacing; Wafer combo settle).
// FAIL: If `a` is X, `y` is X (not 'all zero'). Enable=0 must force all 0.
// DEBUG: Truth-table two vectors. Wafer ALU lab. GTKWave: a,b,y should be simultaneous.
module l01_ex067 (input [1:0] a, input en, output [3:0] y);
  assign y = en ? (4'b0001 << a) : 4'b0000;
endmodule

`ifdef SIM
module tb;
  reg [1:0] a; reg en;
  wire [3:0] y;
  l01_ex067 dut(.a(a),.en(en),.y(y));
  initial begin
    a=2'd1; en=1; #1; if(y!==4'b0010) $fatal;

    $display("L-PASS l01_ex067");
    $finish;
  end
endmodule
`endif
