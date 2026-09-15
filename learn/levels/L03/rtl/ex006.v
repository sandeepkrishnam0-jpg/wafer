// L03-ex006  Mod-10 counter (BCD digit)
// I: clk,rst
// O: q[3:0]
// REL: 0..9 then wrap — clock divider cousin
// RUN: icarus, verilator, wafer
// WAFER: blink
module l03_ex006 (input clk, input rst, output reg [3:0] q);
  always @(posedge clk) begin
    if (rst) q <= 4'd0;
    else q <= (q == 4'd9) ? 4'd0 : q + 4'd1;
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst;
  wire [3:0] q;
  l03_ex006 dut(.clk(clk),.rst(rst),.q(q));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; @(posedge clk); rst=0;
    repeat (10) @(posedge clk);
    @(negedge clk); if(q!==4'd0) $fatal;

    $display("L-PASS l03_ex006");
    $finish;
  end
endmodule
`endif
