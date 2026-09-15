module dut (input clk, input rst, input start, input [7:0] data, output tx, output busy);
  reg [3:0] bit_idx; reg [9:0] sh; reg busy_r;
  assign tx = busy_r ? sh[0] : 1'b1;
  assign busy = busy_r;
  always @(posedge clk) begin
    if (rst) begin busy_r<=0; bit_idx<=0; sh<=10'h3FF; end
    else if (!busy_r) begin
      if (start) begin sh<={1'b1,data,1'b0}; busy_r<=1; bit_idx<=0; end
    end else begin
      sh<={1'b1,sh[9:1]}; bit_idx<=bit_idx+1'b1;
      if (bit_idx==4'd9) busy_r<=0;
    end
  end
endmodule
