module dut (input clk, input rst, input awvalid, input [7:0] awaddr, output awready, output reg [7:0] latched);
  reg busy;
  assign awready = ~busy;
  always @(posedge clk) begin
    if (rst) begin busy<=0; latched<=0; end
    else if (awvalid && awready) begin latched<=awaddr; busy<=1; end
    else busy<=0;
  end
endmodule
