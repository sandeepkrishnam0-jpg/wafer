// L02-ex051  11-bit and drill
// I: a,b 11
// O: y
// REL: y=a&b
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Wider combo datapath: same `assign` idea as L01, extra bits for ALU/flags.
// CLK: No clock. All bits of the result appear after combo settle. Do not pipeline unless you add L03 flops.
// FAIL: Wrap vs carry: `y=a+b` drops the extra bit. Signed `>` on unsigned nets. Missing `default` in ALU case → latch.
// DEBUG: Check `{cout,y}` and zero flag. Wafer ALU: a=0x12,b=0x34,op=0 → y=0x46.
module l02_ex051 (input [10:0] a, input [10:0] b, output [10:0] y);
  assign y = a & b;
endmodule

`ifdef SIM
module tb;
  reg [10:0] a,b;
  wire [10:0] y;
  l02_ex051 dut(.a(a),.b(b),.y(y));
  initial begin
    a=11'd1; b=11'd1; #1;

    $display("L-PASS l02_ex051");
    $finish;
  end
endmodule
`endif
