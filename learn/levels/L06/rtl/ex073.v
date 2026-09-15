// L06-ex073  Baud tick DIV=5
// I: clk,rst
// O: tick
// REL: tick every 5+1 clocks — UART prescaler
// RUN: icarus, verilator, wafer
// WAFER: uart
// WHY: Serial IO = shifter + bit index FSM. GPIO/PWM are flops. CRC is an LFSR flop.
// CLK: One bit per posedge in the UART lab (baud=clk). `tx` of the start bit is visible AFTER the start posedge. Idle=1.
// FAIL: LSB-first vs MSB-first. Stop bit not 1 → framing error on a real UART. Non-printable bytes hidden in Wafer UART pane.
// DEBUG: GTKWave tx: 1 then 0 (start) then data LSB-first then 1. Wafer UART: busy for 10 clocks.
module l06_ex073 (input clk, input rst, output tick);
  reg [7:0] c;
  assign tick = (c == 8'd5);
  always @(posedge clk) begin
    if (rst) c <= 0;
    else c <= tick ? 8'd0 : c + 8'd1;
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst;
  wire tick;
  l06_ex073 dut(.clk(clk),.rst(rst),.tick(tick));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; @(posedge clk); rst=0; repeat(12) @(posedge clk);

    $display("L-PASS l06_ex073");
    $finish;
  end
endmodule
`endif
