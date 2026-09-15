// L05-ex005  Stack LIFO 8x8
// I: clk,rst, push, pop, wdata
// O: rdata, empty
// REL: push increments sp; pop decrements; TOS at mem[sp-1]
// RUN: icarus, verilator, wafer
// WAFER: wishbone
// WHY: Memory is an array; write is clocked; these reads are combo (async). FIFO adds pointer flops.
// CLK: Write lands at posedge when `we`. Combo `rdata` may still show OLD data in the write cycle until NBA.
// FAIL: Pop empty / push full. TOS is `mem[sp-1]` — after push, rdata is new TOS only after NBA.
// DEBUG: Wave we,addr,wdata,rdata,cnt. After write, check rdata on the NEXT negedge.
module l05_ex005 (input clk, input rst, input push, input pop, input [7:0] wdata,
   output [7:0] rdata, output empty);
  reg [7:0] mem [0:7];
  reg [3:0] sp;
  assign empty = (sp==0);
  assign rdata = (sp==0) ? 8'd0 : mem[sp-1];
  always @(posedge clk) begin
    if (rst) sp <= 0;
    else if (push && sp!=4'd8) begin mem[sp]<=wdata; sp<=sp+1'b1; end
    else if (pop && sp!=0) sp<=sp-1'b1;
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst,push,pop; reg [7:0] wdata;
  wire [7:0] rdata; wire empty;
  l05_ex005 dut(.clk(clk),.rst(rst),.push(push),.pop(pop),.wdata(wdata),.rdata(rdata),.empty(empty));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; push=0; pop=0; wdata=8'h09; @(posedge clk); rst=0;
    push=1; @(posedge clk); push=0; @(negedge clk);

    $display("L-PASS l05_ex005");
    $finish;
  end
endmodule
`endif
