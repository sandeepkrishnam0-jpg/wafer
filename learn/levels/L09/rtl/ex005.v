// L09-ex005  ICG clock-gate latch style (combo AND)
// I: clk, en
// O: gclk
// REL: gclk = clk & en  (teaching only; silicon uses latch+AND)
// RUN: icarus, verilator
// WAFER: no
module l09_ex005 (input clk, input en, output gclk);
  assign gclk = clk & en;
endmodule

`ifdef SIM
module tb;
  reg clk_i,en;
  wire gclk;
  l09_ex005 dut(.clk(clk_i),.en(en),.gclk(gclk));
  initial begin
    clk_i=1; en=0; #1; if(gclk!==0) $fatal; en=1; #1; if(gclk!==1) $fatal;

    $display("L-PASS l09_ex005");
    $finish;
  end
endmodule
`endif
