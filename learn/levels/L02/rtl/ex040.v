// L02-ex040  Population count 8
// I: a[7:0]
// O: c[3:0]
// REL: count ones — Hamming weight
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Wider combo datapath: same `assign` idea as L01, extra bits for ALU/flags.
// CLK: No clock. All bits of the result appear after combo settle. Do not pipeline unless you add L03 flops.
// FAIL: Wrap vs carry: `y=a+b` drops the extra bit. Signed `>` on unsigned nets. Missing `default` in ALU case → latch.
// DEBUG: Check `{cout,y}` and zero flag. Wafer ALU: a=0x12,b=0x34,op=0 → y=0x46.
module l02_ex040 (input [7:0] a, output [3:0] c);
  assign c = a[0]+a[1]+a[2]+a[3]+a[4]+a[5]+a[6]+a[7];
endmodule

`ifdef SIM
module tb;
  reg [7:0] a;
  wire [3:0] c;
  l02_ex040 dut(.a(a),.c(c));
  initial begin
    a=8'hFF; #1; if(c!==4'd8) $fatal;

    $display("L-PASS l02_ex040");
    $finish;
  end
endmodule
`endif
