module dut (input clk, input rst, input async_in, output sync);
  reg ff0,ff1; assign sync=ff1;
  always @(posedge clk) if (rst) begin ff0<=0; ff1<=0; end else begin ff0<=async_in; ff1<=ff0; end
endmodule
