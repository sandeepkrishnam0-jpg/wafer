// L01-ex047  Gray to binary 4
// I: g[3:0]
// O: b[3:0]
// REL: prefix XOR of gray bits
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex047 (input [3:0] g, output [3:0] b);
  assign b[3] = g[3];
  assign b[2] = g[3]^g[2];
  assign b[1] = g[3]^g[2]^g[1];
  assign b[0] = g[3]^g[2]^g[1]^g[0];
endmodule

`ifdef SIM
module tb;
  reg [3:0] g;
  wire [3:0] b;
  l01_ex047 dut(.g(g),.b(b));
  initial begin
    g=4'b0010; #1; if(b!==4'b0011) $fatal;

    $display("L-PASS l01_ex047");
    $finish;
  end
endmodule
`endif
