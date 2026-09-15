// L01-ex046  Binary to Gray 4
// I: b[3:0]
// O: g[3:0]
// REL: g = b ^ (b>>1)
// RUN: icarus, verilator, wafer
// WAFER: alu
module l01_ex046 (input [3:0] b, output [3:0] g);
  assign g = b ^ (b >> 1);
endmodule

`ifdef SIM
module tb;
  reg [3:0] b;
  wire [3:0] g;
  l01_ex046 dut(.b(b),.g(g));
  initial begin
    b=4'b0011; #1; if(g!==4'b0010) $fatal;

    $display("L-PASS l01_ex046");
    $finish;
  end
endmodule
`endif
