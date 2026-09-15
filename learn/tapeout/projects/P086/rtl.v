module dut (input clk, input rst, input in_v, input [7:0] in_d, output reg out_v, output reg [7:0] out_d);
  always @(posedge clk) begin
    if (rst) begin out_v<=0; out_d<=0; end
    else begin out_v<=in_v; if (in_v) out_d<=in_d; end
  end
endmodule
