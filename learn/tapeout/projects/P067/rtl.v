module dut (input clk, input rst, input [3:0] irq_in, input [3:0] mask, input [3:0] ack, output irq_out, output [3:0] pend);
  reg [3:0] p; assign pend=p; assign irq_out = |(p & ~mask);
  always @(posedge clk) if (rst) p<=0; else p <= (p | irq_in) & ~ack;
endmodule
