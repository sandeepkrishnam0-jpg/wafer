`timescale 1ns/1ps
module tb;
  reg clk;
  reg rst;
  wire [7:0] gpio,uart_char; wire uart_stb;
  dut dut(.clk(clk),.rst(rst),.gpio(gpio),.uart_char(uart_char),.uart_stb(uart_stb));
  initial clk = 0;
  always #5 clk = ~clk;
  initial begin
    rst=1; @(posedge clk); rst=0; repeat(5) @(posedge clk); @(negedge clk); if(gpio!==8'hA5) $fatal;

    $display("PASS P052");
    $finish;
  end
endmodule
