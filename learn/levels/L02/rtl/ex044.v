// L02-ex044  Average of two 8-bit (unbiased >>1)
// I: a,b
// O: y
// REL: y=(a+b)>>1
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Wider combo datapath: same `assign` idea as L01, extra bits for ALU/flags.
// CLK: No clock. All bits of the result appear after combo settle. Do not pipeline unless you add L03 flops.
// FAIL: Wrap vs carry: `y=a+b` drops the extra bit. Signed `>` on unsigned nets. Missing `default` in ALU case → latch.
// DEBUG: Check `{cout,y}` and zero flag. Wafer ALU: a=0x12,b=0x34,op=0 → y=0x46.
module l02_ex044 (input [7:0] a, input [7:0] b, output [7:0] y);
  assign y = (a + b) >> 1;
endmodule

`ifdef SIM
module tb;
  reg [7:0] a,b;
  wire [7:0] y;
  l02_ex044 dut(.a(a),.b(b),.y(y));
  initial begin
    a=8'd10; b=8'd20; #1; if(y!==8'd15) $fatal;

    $display("L-PASS l02_ex044");
    $finish;
  end
endmodule
`endif
