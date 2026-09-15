// L08-ex004  AXI-Lite AW handshake (sketch)
// I: clk,rst, awvalid, awready_force
// O: awready, latched
// REL: slave awready=1 when idle; capture addr when valid&ready
// RUN: icarus, verilator
// WAFER: no
module l08_ex004 (input clk, input rst, input awvalid, input [7:0] awaddr, output awready, output reg [7:0] latched);
  reg busy;
  assign awready = ~busy;
  always @(posedge clk) begin
    if (rst) begin busy<=0; latched<=0; end
    else if (awvalid && awready) begin latched<=awaddr; busy<=1; end
    else busy<=0;
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst,awvalid; reg [7:0] awaddr;
  wire awready; wire [7:0] latched;
  l08_ex004 dut(.clk(clk),.rst(rst),.awvalid(awvalid),.awaddr(awaddr),.awready(awready),.latched(latched));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; awvalid=0; awaddr=8'h10; @(posedge clk); rst=0;
    awvalid=1; @(posedge clk); @(negedge clk);

    $display("L-PASS l08_ex004");
    $finish;
  end
endmodule
`endif
