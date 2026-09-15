module dut (input clk, input rst, output reg [7:0] led);
  always @(posedge clk) begin
    if (rst) led <= 8'd0;
    else led <= led + 8'd1;
  end
endmodule
