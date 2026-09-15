module dut (input clk, input rst, input d, output q, output mismatch);
  reg q0,q1; assign q=q0; assign mismatch=q0^q1;
  always @(posedge clk) if (rst) begin q0<=0; q1<=0; end else begin q0<=d; q1<=d; end
endmodule
