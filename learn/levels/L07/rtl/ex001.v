// L07-ex001  4-bit PC + increment
// I: clk,rst, load, tgt
// O: pc
// REL: pc<=0 on rst; else load? tgt : pc+1
// RUN: icarus, verilator, wafer
// WAFER: pico
module l07_ex001 (input clk, input rst, input load, input [3:0] tgt, output reg [3:0] pc);
  always @(posedge clk) begin
    if (rst) pc <= 4'd0;
    else if (load) pc <= tgt;
    else pc <= pc + 4'd1;
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst,load; reg [3:0] tgt;
  wire [3:0] pc;
  l07_ex001 dut(.clk(clk),.rst(rst),.load(load),.tgt(tgt),.pc(pc));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; load=0; tgt=4'd0; @(posedge clk); rst=0;
    repeat (3) @(posedge clk); @(negedge clk); if(pc!==4'd3) $fatal;

    $display("L-PASS l07_ex001");
    $finish;
  end
endmodule
`endif
