// L07-ex003  ALU + writeback (one issue)
// I: clk,rst, we, op, a, b
// O: y
// REL: execute ALU then optional RF write of y
// RUN: icarus, verilator, wafer
// WAFER: pico
// WHY: CPU = PC flop + combo decode of IR + RF/ALU/mem. One instr / posedge in these toys.
// CLK: Fetch IR from imem[pc] (combo). Execute on posedge. PC NBA at end of that cycle. Reset PC=0, keep ROM.
// FAIL: Double-write PC (jump then +1). Wrong bitfields. HALT still incrementing. X PC. Decode using NEW pc same cycle (skipped instr).
// DEBUG: Probe pc, ir, op, gpio, uart_stb. Wafer PicoSoC: HELLO then pc loops at 15.
module l07_ex003 (input clk, input rst, input we, input [1:0] op, input [7:0] a, input [7:0] b, output reg [7:0] y);
  wire [7:0] r = (op==2'd0)?(a+b):(op==2'd1)?(a-b):(op==2'd2)?(a&b):(a|b);
  always @(posedge clk) begin
    if (rst) y <= 0;
    else if (we) y <= r;
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst,we; reg [1:0] op; reg [7:0] a,b;
  wire [7:0] y;
  l07_ex003 dut(.clk(clk),.rst(rst),.we(we),.op(op),.a(a),.b(b),.y(y));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; we=0; op=0; a=8'd2; b=8'd3; @(posedge clk); rst=0;
    we=1; @(posedge clk); @(negedge clk); if(y!==8'd5) $fatal;

    $display("L-PASS l07_ex003");
    $finish;
  end
endmodule
`endif
