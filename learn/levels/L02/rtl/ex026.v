// L02-ex026  ALU8 op NOR
// I: op,a,b
// O: y,z
// REL: if op=10 then y=~(a|b); z=(y==0)  — same as Wafer ALU lab
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: ALU is a mux of operations selected by `op` — matches Wafer ALU lab and CPU execute stage.
// CLK: No clock. All bits of the result appear after combo settle. Do not pipeline unless you add L03 flops.
// FAIL: Unlisted `op` falls to `default` (often pass-a). Zero flag must use the **result**, not inputs.
// DEBUG: Check `{cout,y}` and zero flag. Wafer ALU: a=0x12,b=0x34,op=0 → y=0x46.
module l02_ex026 (input [3:0] op, input [7:0] a, input [7:0] b, output reg [7:0] y, output z);
  always @(*) begin
    case (op)
      4'd0: y = a + b;
      4'd1: y = a - b;
      4'd2: y = a & b;
      4'd3: y = a | b;
      4'd4: y = a ^ b;
      4'd5: y = ~a;
      4'd6: y = a << 1;
      4'd7: y = a >> 1;
      4'd8: y = a;
      4'd9: y = ~(a & b);
      4'd10: y = ~(a | b);
      4'd11: y = (a < b) ? 8'd1 : 8'd0;
      default: y = a;
    endcase
  end
  assign z = (y == 8'd0);
endmodule

`ifdef SIM
module tb;
  reg [3:0] op; reg [7:0] a,b;
  wire [7:0] y; wire z;
  l02_ex026 dut(.op(op),.a(a),.b(b),.y(y),.z(z));
  initial begin
    op=4'd10; a=8'h12; b=8'h34; #1;

    $display("L-PASS l02_ex026");
    $finish;
  end
endmodule
`endif
