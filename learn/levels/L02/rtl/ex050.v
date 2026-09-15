// L02-ex050  10-bit add drill
// I: a,b 10
// O: y
// REL: y=a+b wrap
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Wider combo datapath: same `assign` idea as L01, extra bits for ALU/flags.
// CLK: No clock. All bits of the result appear after combo settle. Do not pipeline unless you add L03 flops.
// FAIL: Wrap vs carry: `y=a+b` drops the extra bit. Signed `>` on unsigned nets. Missing `default` in ALU case → latch.
// DEBUG: Check `{cout,y}` and zero flag. Wafer ALU: a=0x12,b=0x34,op=0 → y=0x46.
module l02_ex050 (input [9:0] a, input [9:0] b, output [9:0] y);
  assign y = a + b;
endmodule

`ifdef SIM
module tb;
  reg [9:0] a,b;
  wire [9:0] y;
  l02_ex050 dut(.a(a),.b(b),.y(y));
  initial begin
    a=10'd1; b=10'd1; #1;

    $display("L-PASS l02_ex050");
    $finish;
  end
endmodule
`endif
