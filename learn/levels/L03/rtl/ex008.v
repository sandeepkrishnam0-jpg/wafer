// L03-ex008  PISO (parallel in serial out)
// I: clk,rst,load,p[7:0]
// O: s
// REL: load captures p; then s=q[0] while shifting
// RUN: icarus, verilator, wafer
// WAFER: blink
// WHY: Shift register = flops with neighbor taps. UART/SPI are this plus a bit counter.
// CLK: q updates on rising `clk` only. Hold `rst` for ≥1 posedge. Sample outputs on negedge to avoid TB races. Wafer Step = 1 period.
// FAIL: Concat order `{q[6:0],din}` vs `{din,q[7:1]}` bit-reverses the byte.
// DEBUG: Wave clk,rst,d,q. q must move one edge after d. Wafer blinker: led increments after Reset.
module l03_ex008 (input clk, input rst, input load, input [7:0] p, output s);
  reg [7:0] q;
  assign s = q[0];
  always @(posedge clk) begin
    if (rst) q <= 8'd0;
    else if (load) q <= p;
    else q <= {1'b0, q[7:1]};
  end
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg rst,load; reg [7:0] p;
  wire s;
  l03_ex008 dut(.clk(clk),.rst(rst),.load(load),.p(p),.s(s));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    rst=1; load=0; p=8'hA5; @(posedge clk); rst=0;
    load=1; @(posedge clk); load=0;
    @(negedge clk); if(s!==1'b1) $fatal;

    $display("L-PASS l03_ex008");
    $finish;
  end
endmodule
`endif
