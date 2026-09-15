module dut (input clk, input rst, output [7:0] led, output [7:0] id, output par);
  reg [7:0] c;
  assign led=c; assign id=8'hA5; assign par=^c;
  always @(posedge clk) if (rst) c<=0; else c<=c+1'b1;
endmodule
