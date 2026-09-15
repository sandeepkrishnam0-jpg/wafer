// L06-ex001  UART TX 8N1 (lab baud=1 clock/bit)
// I: clk,rst,start,data
// O: tx,busy
// REL: start loads {stop,data,start=0}; shift 10 bits; tx=sh[0] — Wafer UART lab
// RUN: icarus, verilator, wafer
// WAFER: uart
// WHY: Serial IO = shifter + bit index FSM. GPIO/PWM are flops. CRC is an LFSR flop.
// CLK: One bit per posedge in the UART lab (baud=clk). `tx` of the start bit is visible AFTER the start posedge. Idle=1.
// FAIL: LSB-first vs MSB-first. Stop bit not 1 → framing error on a real UART. Non-printable bytes hidden in Wafer UART pane.
// DEBUG: GTKWave tx: 1 then 0 (start) then data LSB-first then 1. Wafer UART: busy for 10 clocks.
module l06_ex001 (input clk, input rst, input start, input [7:0] data, output tx, output busy);
  reg [3:0] bit_idx;
  reg [9:0] sh;
  reg busy_r;
  assign tx = busy_r ? sh[0] : 1'b1;
  assign busy = busy_r;
  always @(posedge clk) begin
    if (rst) begin busy_r<=0; bit_idx<=0; sh<=10'h3FF; end
    else if (!busy_r) begin
      if (start) begin sh<={1'b1,data,1'b0}; busy_r<=1; bit_idx<=0; end
    end else begin
      sh <= {1'b1, sh[9:1]};
      bit_idx <= bit_idx + 1'b1;
      if (bit_idx==4'd9) busy_r<=0;
    end
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst,start; reg [7:0] data;
  wire tx,busy;
  l06_ex001 dut(.clk(clk),.rst(rst),.start(start),.data(data),.tx(tx),.busy(busy));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; start=0; data=8'h41; @(posedge clk); rst=0;
    start=1; @(posedge clk); start=0;
    @(negedge clk); if(tx!==0) $fatal; // start bit

    $display("L-PASS l06_ex001");
    $finish;
  end
endmodule
`endif
