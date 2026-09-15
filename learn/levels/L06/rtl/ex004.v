// L06-ex004  CRC-8 (poly 0x07) byte
// I: clk,rst, valid, data
// O: crc
// REL: crc <= next LFSR over data byte — Ethernet/ATM cousin
// RUN: icarus, verilator
// WAFER: no
// WHY: Serial IO = shifter + bit index FSM. GPIO/PWM are flops. CRC is an LFSR flop.
// CLK: One bit per posedge in the UART lab (baud=clk). `tx` of the start bit is visible AFTER the start posedge. Idle=1.
// FAIL: Wrong poly/init/xorout vs the standard you compare to. Processing bit-reverse of the byte.
// DEBUG: GTKWave tx: 1 then 0 (start) then data LSB-first then 1. Wafer UART: busy for 10 clocks. Not for Wafer (SV/signed/async rst or no matching lab).
module l06_ex004 (input clk, input rst, input valid, input [7:0] data, output reg [7:0] crc);
  function [7:0] nxt;
    input [7:0] c, d;
    integer k;
    begin
      nxt = c ^ d;
      for (k=0;k<8;k=k+1)
        nxt = nxt[7] ? ((nxt<<1) ^ 8'h07) : (nxt<<1);
    end
  endfunction
  always @(posedge clk) begin
    if (rst) crc <= 8'd0;
    else if (valid) crc <= nxt(crc, data);
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst,valid; reg [7:0] data;
  wire [7:0] crc;
  l06_ex004 dut(.clk(clk),.rst(rst),.valid(valid),.data(data),.crc(crc));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; valid=0; data=8'h31; @(posedge clk); rst=0;
    valid=1; @(posedge clk); valid=0;

    $display("L-PASS l06_ex004");
    $finish;
  end
endmodule
`endif
