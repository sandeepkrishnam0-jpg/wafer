// L01-ex032  3-to-8 decoder
// I: a[2:0]
// O: y[7:0] one-hot
// REL: y[i]=1 iff a==i
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Decoder is a shifted one-hot; mutually exclusive outputs.
// CLK: No clock. `y` tracks inputs in the same timestep (Icarus #1 delay is only TB spacing; Wafer combo settle).
// FAIL: If `a` is X, `y` is X (not 'all zero'). Enable=0 must force all 0.
// DEBUG: Truth-table two vectors. Wafer ALU lab. GTKWave: a,b,y should be simultaneous.
module l01_ex032 (input [2:0] a, output [7:0] y);
  assign y = 8'b00000001 << a;
endmodule

`ifdef SIM
module tb;
  reg [2:0] a;
  wire [7:0] y;
  l01_ex032 dut(.a(a),.y(y));
  initial begin
    a=3'd3; #1; if(y!==8'h08) $fatal;

    $display("L-PASS l01_ex032");
    $finish;
  end
endmodule
`endif
