// L02-ex039  BCD correction +6
// I: raw[4:0]
// O: bcd[4:0]
// REL: if nibble>9 or carry, add 6 — decimal ALU
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: ALU is a mux of operations selected by `op` — matches Wafer ALU lab and CPU execute stage.
// CLK: No clock. All bits of the result appear after combo settle. Do not pipeline unless you add L03 flops.
// FAIL: Unlisted `op` falls to `default` (often pass-a). Zero flag must use the **result**, not inputs.
// DEBUG: Check `{cout,y}` and zero flag. Wafer ALU: a=0x12,b=0x34,op=0 → y=0x46.
module l02_ex039 (input [4:0] raw, output [4:0] bcd);
  assign bcd = (raw > 5'd9) ? (raw + 5'd6) : raw;
endmodule

`ifdef SIM
module tb;
  reg [4:0] raw;
  wire [4:0] bcd;
  l02_ex039 dut(.raw(raw),.bcd(bcd));
  initial begin
    raw=5'd10; #1; if(bcd!==5'd16) $fatal;

    $display("L-PASS l02_ex039");
    $finish;
  end
endmodule
`endif
