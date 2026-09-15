`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst,sel,tx; reg [7:0] led;
  wire [7:0] uo;
  dut dut(.clk(clk),.rst(rst),.sel(sel),.led(led),.tx(tx),.uo(uo));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; sel=0; led=8'h3; tx=1; @(posedge clk); rst=0; @(posedge clk); @(negedge clk); if(uo!==8'h3) $fatal;

    $display("PASS P073");
    $finish;
  end
endmodule
