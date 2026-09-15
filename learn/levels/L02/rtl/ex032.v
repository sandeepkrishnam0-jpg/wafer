// L02-ex032  Signed 8-bit compare (MSB sign)
// I: a,b [7:0]
// O: lt
// REL: lt if a<b treating MSB as sign (simple sign-magnitude-ish: a[7]!=b[7] ? a[7] : unsigned)
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Wider combo datapath: same `assign` idea as L01, extra bits for ALU/flags.
// CLK: No clock. All bits of the result appear after combo settle. Do not pipeline unless you add L03 flops.
// FAIL: Wrap vs carry: `y=a+b` drops the extra bit. Signed `>` on unsigned nets. Missing `default` in ALU case → latch.
// DEBUG: Check `{cout,y}` and zero flag. Wafer ALU: a=0x12,b=0x34,op=0 → y=0x46.
module l02_ex032 (input [7:0] a, input [7:0] b, output lt);
  wire sa = a[7], sb = b[7];
  assign lt = (sa != sb) ? sa : (a[6:0] < b[6:0]);
endmodule

`ifdef SIM
module tb;
  reg [7:0] a,b;
  wire lt;
  l02_ex032 dut(.a(a),.b(b),.lt(lt));
  initial begin
    a=8'hFF; b=8'h01; #1; if(lt!==1) $fatal;

    $display("L-PASS l02_ex032");
    $finish;
  end
endmodule
`endif
