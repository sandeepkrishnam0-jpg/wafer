`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst,go;
  wire fail,done;
  dut dut(.clk(clk),.rst(rst),.go(go),.fail(fail),.done(done));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; go=0; @(posedge clk); rst=0; go=1; @(posedge clk); go=0;
    repeat(20) @(posedge clk); @(negedge clk); if(done!==1 || fail!==0) $fatal;

    $display("PASS P099");
    $finish;
  end
endmodule
