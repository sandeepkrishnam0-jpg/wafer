// L02-ex006  8-bit incrementer
// I: a 8
// O: y
// REL: y=a+1 wrap
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Wider combo datapath: same `assign` idea as L01, extra bits for ALU/flags.
// CLK: No clock. All bits of the result appear after combo settle. Do not pipeline unless you add L03 flops.
// FAIL: Wrap vs carry: `y=a+b` drops the extra bit. Signed `>` on unsigned nets. Missing `default` in ALU case → latch.
// DEBUG: Check `{cout,y}` and zero flag. Wafer ALU: a=0x12,b=0x34,op=0 → y=0x46.
module l02_ex006 (input [7:0] a, output [7:0] y);
  assign y = a + 1'b1;
endmodule

`ifdef SIM
module tb;
  reg [7:0] a;
  wire [7:0] y;
  l02_ex006 dut(.a(a),.y(y));
  initial begin
    a=8'd1; #1; if(y!==8'd2) $fatal;

    $display("L-PASS l02_ex006");
    $finish;
  end
endmodule
`endif
