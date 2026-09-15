module dut (input clk, input rst, input [7:0] din, output [7:0] dout);
  reg [7:0] s0,s1,s2; assign dout=s2;
  always @(posedge clk) begin
    if (rst) begin s0<=0;s1<=0;s2<=0; end
    else begin s0<=din; s1<=s0; s2<=s1; end
  end
endmodule
