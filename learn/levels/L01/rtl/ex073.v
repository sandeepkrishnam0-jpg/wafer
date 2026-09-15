// L01-ex073  Mux2 on 8-bit bus
// I: sel, d0,d1 [7:0]
// O: y[7:0]
// REL: byte mux — ALU lab cousin
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex073 (input sel, input [7:0] d0, input [7:0] d1, output [7:0] y);
  assign y = sel ? d1 : d0;
endmodule

`ifdef SIM
module tb;
  reg sel; reg [7:0] d0,d1;
  wire [7:0] y;
  l01_ex073 dut(.sel(sel),.d0(d0),.d1(d1),.y(y));
  initial begin
    sel=1; d0=8'h11; d1=8'h22; #1; if(y!==8'h22) $fatal;

    $display("L-PASS l01_ex073");
    $finish;
  end
endmodule
`endif
