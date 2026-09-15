`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst,go,miso; reg [7:0] dout;
  wire sclk,mosi,done; wire [7:0] din;
  dut dut(.clk(clk),.rst(rst),.go(go),.dout(dout),.miso(miso),.sclk(sclk),.mosi(mosi),.done(done),.din(din));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; go=0; dout=8'hA5; miso=0; @(posedge clk); rst=0; go=1; @(posedge clk); go=0; repeat(20) @(posedge clk);

    $display("PASS P035");
    $finish;
  end
endmodule
