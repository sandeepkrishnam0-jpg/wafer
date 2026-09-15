module dut (input clk, input rst, input we, input [7:0] wdata, output [7:0] cnt, output irq);
  reg [7:0] c,m;
  assign cnt=c; assign irq=(c==m);
  always @(posedge clk) begin
    if (rst) begin c<=0; m<=8'hFF; end
    else begin c<=c+1'b1; if (we) m<=wdata; end
  end
endmodule
