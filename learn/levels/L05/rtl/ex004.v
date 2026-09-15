// L05-ex004  ROM 8-entry (boot vectors)
// I: addr[2:0]
// O: data[15:0]
// REL: combo ROM — PicoSoC IMEM cousin
// RUN: icarus, verilator, wafer
// WAFER: pico
// WHY: Memory is an array; write is clocked; these reads are combo (async). FIFO adds pointer flops.
// CLK: No clock on ROM. Data is a mux of constants. CPU PC flop chooses the row.
// FAIL: X PC → X fetch. Wrong reset vector (not addr 0).
// DEBUG: Wave we,addr,wdata,rdata,cnt. After write, check rdata on the NEXT negedge.
module l05_ex004 (input [2:0] addr, output [15:0] data);
  assign data =
    (addr==3'd0) ? 16'h7148 :
    (addr==3'd1) ? 16'hD100 :
    (addr==3'd2) ? 16'h7145 :
    (addr==3'd3) ? 16'hD100 : 16'h0000;
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg [2:0] addr;
  wire [15:0] data;
  l05_ex004 dut(.addr(addr),.data(data));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    addr=3'd0; #1; if(data!==16'h7148) $fatal;
    addr=3'd1; #1; if(data!==16'hD100) $fatal;
    $display("rom ok");

    $display("L-PASS l05_ex004");
    $finish;
  end
endmodule
`endif
