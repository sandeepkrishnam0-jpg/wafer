module dut (input clk, input rst, input set, input clr, input [1:0] idx, output [3:0] busy);
  reg [3:0] b; assign busy=b;
  always @(posedge clk) begin
    if (rst) b<=0;
    else begin if (set) b[idx]<=1; if (clr) b[idx]<=0; end
  end
endmodule
