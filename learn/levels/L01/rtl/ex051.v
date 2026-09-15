// L01-ex051  Population count 4
// I: d[3:0]
// O: c[2:0]
// REL: c = number of 1s
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex051 (input [3:0] d, output [2:0] c);
  assign c = d[0]+d[1]+d[2]+d[3];
endmodule

`ifdef SIM
module tb;
  reg [3:0] d;
  wire [2:0] c;
  l01_ex051 dut(.d(d),.c(c));
  initial begin
    d=4'b1101; #1; if(c!==3'd3) $fatal;

    $display("L-PASS l01_ex051");
    $finish;
  end
endmodule
`endif
