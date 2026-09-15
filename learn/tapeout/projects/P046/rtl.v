module dut (input clk, input rst, input we, input [7:0] wdata, output reg start, output reg [7:0] data);
  always @(posedge clk) begin
    if (rst) begin start<=0; data<=0; end
    else begin start<=we; if (we) data<=wdata; end
  end
endmodule
