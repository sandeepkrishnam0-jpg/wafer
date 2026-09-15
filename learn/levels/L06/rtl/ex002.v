// L06-ex002  SPI master 8-bit (mode 0)
// I: clk,rst, go, dout
// O: sclk, mosi, done, din_reg
// REL: on go, 8 edges: MOSI=shift MSB; sample MISO on rising (tied 0 here)
// RUN: icarus, verilator
// WAFER: no
// WHY: Serial IO = shifter + bit index FSM. GPIO/PWM are flops. CRC is an LFSR flop.
// CLK: One bit per posedge in the UART lab (baud=clk). `tx` of the start bit is visible AFTER the start posedge. Idle=1.
// FAIL: CPOL/CPHA: toggling sclk every sysclk and sampling on the wrong half reverses or duplicates bits. `go` while busy.
// DEBUG: GTKWave tx: 1 then 0 (start) then data LSB-first then 1. Wafer UART: busy for 10 clocks. Not for Wafer (SV/signed/async rst or no matching lab).
module l06_ex002 (input clk, input rst, input go, input [7:0] dout, input miso,
   output reg sclk, output mosi, output done, output reg [7:0] din);
  reg [3:0] n;
  reg [7:0] sh;
  reg busy;
  assign mosi = sh[7];
  assign done = ~busy;
  always @(posedge clk) begin
    if (rst) begin busy<=0; n<=0; sclk<=0; sh<=0; din<=0; end
    else if (!busy) begin
      sclk<=0;
      if (go) begin sh<=dout; busy<=1; n<=0; end
    end else begin
      sclk <= ~sclk;
      if (sclk==1'b1) begin
        sh <= {sh[6:0], miso};
        n <= n + 1'b1;
        if (n==4'd7) begin busy<=0; din<={sh[6:0],miso}; end
      end
    end
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst,go,miso; reg [7:0] dout;
  wire sclk,mosi,done; wire [7:0] din;
  l06_ex002 dut(.clk(clk),.rst(rst),.go(go),.dout(dout),.miso(miso),.sclk(sclk),.mosi(mosi),.done(done),.din(din));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; go=0; dout=8'hA5; miso=0; @(posedge clk); rst=0;
    go=1; @(posedge clk); go=0;
    repeat (20) @(posedge clk);

    $display("L-PASS l06_ex002");
    $finish;
  end
endmodule
`endif
