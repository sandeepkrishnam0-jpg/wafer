module dut (input clk, input rst, input d, output reg pulse);
  reg prev;
  always @(posedge clk) begin
    if (rst) begin prev<=0; pulse<=0; end
    else begin pulse <= d & ~prev; prev <= d; end
  end
endmodule
