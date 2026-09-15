// L02-ex043  Saturating add 8
// I: a,b
// O: y
// REL: y=min(a+b,255)
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Wider combo datapath: same `assign` idea as L01, extra bits for ALU/flags.
// CLK: No clock. All bits of the result appear after combo settle. Do not pipeline unless you add L03 flops.
// FAIL: Must test the carry-out of the wide sum; comparing the wrapped 8-bit value to 255 is too late.
// DEBUG: Check `{cout,y}` and zero flag. Wafer ALU: a=0x12,b=0x34,op=0 → y=0x46.
module l02_ex043 (input [7:0] a, input [7:0] b, output [7:0] y);
  wire [8:0] t = a + b;
  assign y = t[8] ? 8'hFF : t[7:0];
endmodule

`ifdef SIM
module tb;
  reg [7:0] a,b;
  wire [7:0] y;
  l02_ex043 dut(.a(a),.b(b),.y(y));
  initial begin
    a=8'hF0; b=8'h20; #1; if(y!==8'hFF) $fatal;

    $display("L-PASS l02_ex043");
    $finish;
  end
endmodule
`endif
