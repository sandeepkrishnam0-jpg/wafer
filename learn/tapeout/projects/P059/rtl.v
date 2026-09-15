module dut (input clk, input rst, input load,
   input signed [7:0] a0, input signed [7:0] a1,
   input signed [7:0] w00, input signed [7:0] w01, input signed [7:0] w10, input signed [7:0] w11,
   output signed [15:0] c00, output signed [15:0] c01, output signed [15:0] c10, output signed [15:0] c11);
  reg signed [7:0] wr00,wr01,wr10,wr11;
  reg signed [15:0] p00,p01,p10,p11;
  assign c00=p00; assign c01=p01; assign c10=p10; assign c11=p11;
  always @(posedge clk) begin
    if (rst) begin wr00<=0;wr01<=0;wr10<=0;wr11<=0; p00<=0;p01<=0;p10<=0;p11<=0; end
    else if (load) begin wr00<=w00; wr01<=w01; wr10<=w10; wr11<=w11; end
    else begin p00<=a0*wr00; p01<=a0*wr01; p10<=a1*wr10; p11<=a1*wr11; end
  end
endmodule
