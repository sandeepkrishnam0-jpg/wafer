// L02-ex036  Carry save 3:2 compressor
// I: a,b,c
// O: ps, pc
// REL: ps=a^b^c; pc=(a&b)|(b&c)|(a&c)  — adder building block / TPU cousin
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Wider combo datapath: same `assign` idea as L01, extra bits for ALU/flags.
// CLK: No clock. All bits of the result appear after combo settle. Do not pipeline unless you add L03 flops.
// FAIL: Wrap vs carry: `y=a+b` drops the extra bit. Signed `>` on unsigned nets. Missing `default` in ALU case → latch.
// DEBUG: Check `{cout,y}` and zero flag. Wafer ALU: a=0x12,b=0x34,op=0 → y=0x46.
module l02_ex036 (input a, input b, input c, output ps, output pc);
  assign ps = a ^ b ^ c;
  assign pc = (a&b)|(b&c)|(a&c);
endmodule

`ifdef SIM
module tb;
  reg a,b,c;
  wire ps,pc;
  l02_ex036 dut(.a(a),.b(b),.c(c),.ps(ps),.pc(pc));
  initial begin
    a=1;b=1;c=0; #1; if(ps!==0||pc!==1) $fatal;

    $display("L-PASS l02_ex036");
    $finish;
  end
endmodule
`endif
