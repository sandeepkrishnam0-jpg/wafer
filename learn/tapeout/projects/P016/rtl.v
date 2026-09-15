module dut (input clk, input rst, output reg [3:0] q);
  always @(posedge clk) begin
    if (rst) q<=0;
    else q <= (q==4'd9) ? 4'd0 : q+1'b1;
  end
endmodule
