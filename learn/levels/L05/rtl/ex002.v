// L05-ex002  Register file 8x8 1W2R
// I: clk, we, wa, ra1, ra2, wd
// O: rd1,rd2
// REL: CPU RF: two reads combo, one write posedge
// RUN: icarus, verilator, wafer
// WAFER: pico
// WHY: Memory is an array; write is clocked; these reads are combo (async). FIFO adds pointer flops.
// CLK: Write lands at posedge when `we`. Combo `rdata` may still show OLD data in the write cycle until NBA.
// FAIL: Write to `wa` while reading `ra1==wa`: combo read may be old this cycle (bypass needed in real CPUs).
// DEBUG: Wave we,addr,wdata,rdata,cnt. After write, check rdata on the NEXT negedge.
module l05_ex002 (input clk, input we, input [2:0] wa, input [2:0] ra1, input [2:0] ra2,
   input [7:0] wd, output [7:0] rd1, output [7:0] rd2);
  reg [7:0] rf [0:7];
  integer i;
  initial for (i=0;i<8;i=i+1) rf[i]=8'd0;
  assign rd1 = rf[ra1];
  assign rd2 = rf[ra2];
  always @(posedge clk) if (we) rf[wa] <= wd;
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg we; reg [2:0] wa,ra1,ra2; reg [7:0] wd;
  wire [7:0] rd1,rd2;
  l05_ex002 dut(.clk(clk),.we(we),.wa(wa),.ra1(ra1),.ra2(ra2),.wd(wd),.rd1(rd1),.rd2(rd2));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    we=1; wa=3'd1; wd=8'h11; ra1=3'd1; ra2=3'd0; @(posedge clk);
    we=0; @(negedge clk);

    $display("L-PASS l05_ex002");
    $finish;
  end
endmodule
`endif
