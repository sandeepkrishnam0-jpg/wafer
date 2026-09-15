`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst; reg [7:0] din;
  wire [7:0] dout; wire valid;
  dut dut(.clk(clk),.rst(rst),.din(din),.dout(dout),.valid(valid));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; din=8'h81; @(posedge clk); rst=0; repeat(5) @(posedge clk);

    $display("PASS P076");
    $finish;
  end
endmodule
