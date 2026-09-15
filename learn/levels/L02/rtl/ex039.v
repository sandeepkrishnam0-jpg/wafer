// L02-ex039  BCD correction +6
// I: raw[4:0]
// O: bcd[4:0]
// REL: if nibble>9 or carry, add 6 — decimal ALU
// RUN: icarus, verilator, wafer
// WAFER: alu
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
