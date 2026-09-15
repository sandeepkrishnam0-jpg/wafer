// L02-ex007  16-bit adder
// I: a,b 16
// O: sum, cout
// REL:  {cout,sum} = a+b 
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Wider combo datapath: same `assign` idea as L01, extra bits for ALU/flags.
// CLK: No clock. All bits of the result appear after combo settle. Do not pipeline unless you add L03 flops.
// FAIL: Wrap vs carry: `y=a+b` drops the extra bit. Signed `>` on unsigned nets. Missing `default` in ALU case → latch.
// DEBUG: Check `{cout,y}` and zero flag. Wafer ALU: a=0x12,b=0x34,op=0 → y=0x46.
module l02_ex007 (input [15:0] a, input [15:0] b, output [15:0] sum, output cout);
  assign {cout,sum} = a + b;
endmodule

`ifdef SIM
module tb;
  reg [15:0] a,b;
  wire [15:0] sum; wire cout;
  l02_ex007 dut(.a(a),.b(b),.sum(sum),.cout(cout));
  initial begin
    a=16'd3; b=16'd4; #1; if(sum!==16'd7) $fatal;

    $display("L-PASS l02_ex007");
    $finish;
  end
endmodule
`endif
