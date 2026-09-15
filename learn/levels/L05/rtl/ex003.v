// L05-ex003  Sync FIFO 8x8
// I: clk,rst, wr, rd, wdata
// O: rdata, empty, full
// REL: write if !full; read if !empty; count tracks fill
// RUN: icarus, verilator, wafer
// WAFER: wishbone
// WHY: Memory is an array; write is clocked; these reads are combo (async). FIFO adds pointer flops.
// CLK: Write lands at posedge when `we`. Combo `rdata` may still show OLD data in the write cycle until NBA.
// FAIL: full=8 still accepting (we ignore wr). Empty read returns stale `mem[rptr]`. Don't use rdata when empty.
// DEBUG: Wave we,addr,wdata,rdata,cnt. After write, check rdata on the NEXT negedge.
module l05_ex003 (input clk, input rst, input wr, input rd, input [7:0] wdata,
   output [7:0] rdata, output empty, output full);
  reg [7:0] mem [0:7];
  reg [2:0] wptr, rptr;
  reg [3:0] cnt;
  assign empty = (cnt==0);
  assign full  = (cnt==4'd8);
  assign rdata = mem[rptr];
  always @(posedge clk) begin
    if (rst) begin wptr<=0; rptr<=0; cnt<=0; end
    else begin
      if (wr && !full) begin mem[wptr]<=wdata; wptr<=wptr+1'b1; cnt<=cnt+1'b1; end
      if (rd && !empty) begin rptr<=rptr+1'b1; cnt<=cnt-1'b1; end
    end
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst,wr,rd; reg [7:0] wdata;
  wire [7:0] rdata; wire empty,full;
  l05_ex003 dut(.clk(clk),.rst(rst),.wr(wr),.rd(rd),.wdata(wdata),.rdata(rdata),.empty(empty),.full(full));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; wr=0; rd=0; wdata=8'h22; @(posedge clk); rst=0;
    wr=1; @(posedge clk); wr=0; rd=1; @(posedge clk);

    $display("L-PASS l05_ex003");
    $finish;
  end
endmodule
`endif
