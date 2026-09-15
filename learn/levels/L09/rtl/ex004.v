// L09-ex004  Reset synchronizer (async assert)
// I: clk, rst_n_async
// O: rst_n_sync
// REL: 2FF: rst_n_sync rises 2 clocks after async deassert — ASIC/FPGA
// RUN: icarus, verilator
// WAFER: no
module l09_ex004 (input clk, input rst_n_async, output rst_n_sync);
  reg ff0, ff1;
  assign rst_n_sync = ff1;
  always @(posedge clk or negedge rst_n_async) begin
    if (!rst_n_async) begin ff0<=0; ff1<=0; end
    else begin ff0<=1'b1; ff1<=ff0; end
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst_n_async;
  wire rst_n_sync;
  l09_ex004 dut(.clk(clk),.rst_n_async(rst_n_async),.rst_n_sync(rst_n_sync));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst_n_async=0; repeat(2) @(posedge clk);
    rst_n_async=1; @(posedge clk); @(posedge clk); @(negedge clk);
    if(rst_n_sync!==1) $fatal;

    $display("L-PASS l09_ex004");
    $finish;
  end
endmodule
`endif
