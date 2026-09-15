// L02-ex037  8-bit adder with carry in/out
// I: a,b,cin
// O: s,cout
// REL: {cout,s}=a+b+cin
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Wider combo datapath: same `assign` idea as L01, extra bits for ALU/flags.
// CLK: No clock. All bits of the result appear after combo settle. Do not pipeline unless you add L03 flops.
// FAIL: Wrap vs carry: `y=a+b` drops the extra bit. Signed `>` on unsigned nets. Missing `default` in ALU case → latch.
// DEBUG: Check `{cout,y}` and zero flag. Wafer ALU: a=0x12,b=0x34,op=0 → y=0x46.
module l02_ex037 (input [7:0] a, input [7:0] b, input cin, output [7:0] s, output cout);
  assign {cout,s} = a + b + cin;
endmodule

`ifdef SIM
module tb;
  reg [7:0] a,b; reg cin;
  wire [7:0] s; wire cout;
  l02_ex037 dut(.a(a),.b(b),.cin(cin),.s(s),.cout(cout));
  initial begin
    a=8'hFF; b=8'h00; cin=1; #1; if(s!==0||cout!==1) $fatal;

    $display("L-PASS l02_ex037");
    $finish;
  end
endmodule
`endif
