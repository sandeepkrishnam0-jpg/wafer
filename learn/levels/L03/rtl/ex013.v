// L03-ex013  Two-FF synchronizer
// I: clk,rst, async_in
// O: sync
// REL: sync is async delayed 2 clocks — CDC (FPGA/ASIC)
// RUN: icarus, verilator, wafer
// WAFER: blink
module l03_ex013 (input clk, input rst, input async_in, output sync);
  reg ff0, ff1;
  assign sync = ff1;
  always @(posedge clk) begin
    if (rst) begin ff0<=0; ff1<=0; end
    else begin ff0<=async_in; ff1<=ff0; end
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst,async_in;
  wire sync;
  l03_ex013 dut(.clk(clk),.rst(rst),.async_in(async_in),.sync(sync));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; async_in=0; @(posedge clk); rst=0;
    async_in=1; @(posedge clk); @(posedge clk); @(negedge clk);
    if(sync!==1) $fatal;

    $display("L-PASS l03_ex013");
    $finish;
  end
endmodule
`endif
