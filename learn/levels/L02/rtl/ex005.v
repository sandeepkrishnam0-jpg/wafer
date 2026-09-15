// L02-ex005  8-bit subtractor
// I: a,b 8
// O: d, bout
// REL: {bout,d}=a-b unsigned
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Wider combo datapath: same `assign` idea as L01, extra bits for ALU/flags.
// CLK: No clock. All bits of the result appear after combo settle. Do not pipeline unless you add L03 flops.
// FAIL: Wrap vs carry: `y=a+b` drops the extra bit. Signed `>` on unsigned nets. Missing `default` in ALU case → latch.
// DEBUG: Check `{cout,y}` and zero flag. Wafer ALU: a=0x12,b=0x34,op=0 → y=0x46.
module l02_ex005 (input [7:0] a, input [7:0] b, output [7:0] d, output bout);
  assign {bout,d} = a - b;
endmodule

`ifdef SIM
module tb;
  reg [7:0] a,b;
  wire [7:0] d; wire bout;
  l02_ex005 dut(.a(a),.b(b),.d(d),.bout(bout));
  initial begin
    a=8'd9; b=8'd4; #1; if(d!==8'd5) $fatal;

    $display("L-PASS l02_ex005");
    $finish;
  end
endmodule
`endif
