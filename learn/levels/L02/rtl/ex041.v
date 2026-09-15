// L02-ex041  Gray increment (combo)
// I: g[3:0]
// O: ng
// REL: bin=gray2bin; +1; bin2gray
// RUN: icarus, verilator, wafer
// WAFER: alu
module l02_ex041 (input [3:0] g, output [3:0] ng);
  wire [3:0] b, bp;
  assign b[3]=g[3];
  assign b[2]=g[3]^g[2];
  assign b[1]=g[3]^g[2]^g[1];
  assign b[0]=g[3]^g[2]^g[1]^g[0];
  assign bp = b + 4'd1;
  assign ng = bp ^ (bp >> 1);
endmodule

`ifdef SIM
module tb;
  reg [3:0] g;
  wire [3:0] ng;
  l02_ex041 dut(.g(g),.ng(ng));
  initial begin
    g=4'b0000; #1; if(ng!==4'b0001) $fatal;

    $display("L-PASS l02_ex041");
    $finish;
  end
endmodule
`endif
