// L02-ex041  Gray increment (combo)
// I: g[3:0]
// O: ng
// REL: bin=gray2bin; +1; bin2gray
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Wider combo datapath: same `assign` idea as L01, extra bits for ALU/flags.
// CLK: No clock. All bits of the result appear after combo settle. Do not pipeline unless you add L03 flops.
// FAIL: Wrap vs carry: `y=a+b` drops the extra bit. Signed `>` on unsigned nets. Missing `default` in ALU case → latch.
// DEBUG: Check `{cout,y}` and zero flag. Wafer ALU: a=0x12,b=0x34,op=0 → y=0x46.
module l02_ex041 (input [3:0] g, output [3:0] ng);
  wire [3:0] b, bp;
  assign b[3]=g[3];
  assign b[2]=g[3]^g[2];
  assign b[1]=g[3]^g[2]^g[1];
  assign b[0]=g[3]^g[2]^g[1]^g[0];
  assign bp = b + 4'd1;
  assign ng = bp ^ (bp >> 1);
endmodule

`ifdef SIM
module tb;
  reg [3:0] g;
  wire [3:0] ng;
  l02_ex041 dut(.g(g),.ng(ng));
  initial begin
    g=4'b0000; #1; if(ng!==4'b0001) $fatal;

    $display("L-PASS l02_ex041");
    $finish;
  end
endmodule
`endif
