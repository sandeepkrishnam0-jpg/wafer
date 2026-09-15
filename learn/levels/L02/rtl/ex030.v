// L02-ex030  8-bit barrel shift left (combo)
// I: a[7:0], sh[2:0]
// O: y
// REL: y = a << sh
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Wider combo datapath: same `assign` idea as L01, extra bits for ALU/flags.
// CLK: No clock. All bits of the result appear after combo settle. Do not pipeline unless you add L03 flops.
// FAIL: Wrap vs carry: `y=a+b` drops the extra bit. Signed `>` on unsigned nets. Missing `default` in ALU case → latch.
// DEBUG: Check `{cout,y}` and zero flag. Wafer ALU: a=0x12,b=0x34,op=0 → y=0x46.
module l02_ex030 (input [7:0] a, input [2:0] sh, output [7:0] y);
  assign y = a << sh;
endmodule

`ifdef SIM
module tb;
  reg [7:0] a; reg [2:0] sh;
  wire [7:0] y;
  l02_ex030 dut(.a(a),.sh(sh),.y(y));
  initial begin
    a=8'h01; sh=3'd3; #1; if(y!==8'h08) $fatal;

    $display("L-PASS l02_ex030");
    $finish;
  end
endmodule
`endif
