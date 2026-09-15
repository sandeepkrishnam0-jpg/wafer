// L08-ex002  Address decoder 4 slaves
// I: addr[7:0]
// O: sel[3:0]
// REL: sel one-hot by addr[7:6] — SoC map
// RUN: icarus, verilator, wafer
// WAFER: wishbone
// WHY: SoC glue: combo address decode + clocked slave registers. Bus is just those ports at a posedge.
// CLK: Combo. sel bits are a function of addr the same instant.
// FAIL: Using addr[1:0] instead of [7:6] maps every slave on top of each other.
// DEBUG: Wave addr,we,data,gpio. Wafer Wishbone: gpio becomes nonzero after Run.
module l08_ex002 (input [7:0] addr, output [3:0] sel);
  assign sel = 4'b0001 << addr[7:6];
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg [7:0] addr;
  wire [3:0] sel;
  l08_ex002 dut(.addr(addr),.sel(sel));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    addr=8'h80; #1; if(sel!==4'b0100) $fatal;

    $display("L-PASS l08_ex002");
    $finish;
  end
endmodule
`endif
