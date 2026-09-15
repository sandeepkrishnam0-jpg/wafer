module dut (input clk, input rst, input valid_i, input [7:0] data_i, input ready_o,
   output ready_i, output valid_o, output [7:0] data_o);
  reg full; reg [7:0] q;
  assign ready_i=~full; assign valid_o=full; assign data_o=q;
  always @(posedge clk) begin
    if (rst) full<=0;
    else begin
      if (valid_i && ready_i) begin q<=data_i; full<=1; end
      if (valid_o && ready_o) full<=0;
    end
  end
endmodule
