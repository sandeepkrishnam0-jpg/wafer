module dut (input clk, input rst, input sel, input [7:0] led, input tx, output reg [7:0] uo);
  always @(posedge clk) begin
    if (rst) uo<=0;
    else uo <= sel ? {7'd0, tx} : led;
  end
endmodule
