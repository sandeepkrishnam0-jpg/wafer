module dut (input clk, input rst_n_async, output rst_n_sync);
  reg ff0,ff1; assign rst_n_sync=ff1;
  always @(posedge clk or negedge rst_n_async)
    if (!rst_n_async) begin ff0<=0; ff1<=0; end
    else begin ff0<=1'b1; ff1<=ff0; end
endmodule
