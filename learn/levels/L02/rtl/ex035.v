// L02-ex035  Byte mux 4:1
// I: sel[1:0], d0..d3 [7:0]
// O: y
// REL: y=d[sel]
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Wider combo datapath: same `assign` idea as L01, extra bits for ALU/flags.
// CLK: No clock. All bits of the result appear after combo settle. Do not pipeline unless you add L03 flops.
// FAIL: Wrap vs carry: `y=a+b` drops the extra bit. Signed `>` on unsigned nets. Missing `default` in ALU case → latch.
// DEBUG: Check `{cout,y}` and zero flag. Wafer ALU: a=0x12,b=0x34,op=0 → y=0x46.
module l02_ex035 (input [1:0] sel, input [7:0] d0, input [7:0] d1, input [7:0] d2, input [7:0] d3, output [7:0] y);
  assign y = (sel==2'd0)?d0:(sel==2'd1)?d1:(sel==2'd2)?d2:d3;
endmodule

`ifdef SIM
module tb;
  reg [1:0] sel; reg [7:0] d0,d1,d2,d3;
  wire [7:0] y;
  l02_ex035 dut(.sel(sel),.d0(d0),.d1(d1),.d2(d2),.d3(d3),.y(y));
  initial begin
    sel=2'd2; d0=0;d1=1;d2=8'hAA;d3=0; #1; if(y!==8'hAA) $fatal;

    $display("L-PASS l02_ex035");
    $finish;
  end
endmodule
`endif
