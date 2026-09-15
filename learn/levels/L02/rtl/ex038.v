// L02-ex038  BCD add 4+4 (no correction)
// I: a,b [3:0]
// O: s[4:0]
// REL: binary sum; BCD correction is L02 next
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Wider combo datapath: same `assign` idea as L01, extra bits for ALU/flags.
// CLK: No clock. All bits of the result appear after combo settle. Do not pipeline unless you add L03 flops.
// FAIL: Wrap vs carry: `y=a+b` drops the extra bit. Signed `>` on unsigned nets. Missing `default` in ALU case → latch.
// DEBUG: Check `{cout,y}` and zero flag. Wafer ALU: a=0x12,b=0x34,op=0 → y=0x46.
module l02_ex038 (input [3:0] a, input [3:0] b, output [4:0] s);
  assign s = a + b;
endmodule

`ifdef SIM
module tb;
  reg [3:0] a,b;
  wire [4:0] s;
  l02_ex038 dut(.a(a),.b(b),.s(s));
  initial begin
    a=4'd8; b=4'd3; #1; if(s!==5'd11) $fatal;

    $display("L-PASS l02_ex038");
    $finish;
  end
endmodule
`endif
