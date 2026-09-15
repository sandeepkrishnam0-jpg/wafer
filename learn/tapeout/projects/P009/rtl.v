module dut (input clk, input rst, input [7:0] duty, output pwm);
  reg [7:0] cnt;
  assign pwm = (cnt < duty);
  always @(posedge clk) if (rst) cnt<=0; else cnt<=cnt+1'b1;
endmodule
