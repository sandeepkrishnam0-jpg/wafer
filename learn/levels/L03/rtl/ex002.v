// L03-ex002  DFF with enable
// I: clk,rst,en,d
// O: q
// REL: q holds unless en=1 at posedge
// RUN: icarus, verilator, wafer
// WAFER: blink
module l03_ex002 (input clk, input rst, input en, input d, output reg q);
  always @(posedge clk) begin
    if (rst) q <= 1'b0;
    else if (en) q <= d;
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst,en,d;
  wire q;
  l03_ex002 dut(.clk(clk),.rst(rst),.en(en),.d(d),.q(q));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; en=0; d=1; @(posedge clk);
    rst=0; @(posedge clk);
    en=1; d=1; @(posedge clk); @(negedge clk);
    if (q!==1) $fatal;

    $display("L-PASS l03_ex002");
    $finish;
  end
endmodule
`endif
