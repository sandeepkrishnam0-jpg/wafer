// C10-007  4-bit counter
// I: clk, rst
// O: q[3:0]
// REL: q <= 0 if rst else q+1
module cmos_c10_007 (input clk, input rst, output reg [3:0] q);
  always @(posedge clk) begin
    if (rst) q <= 4'b0;
    else q <= q + 4'd1;
  end
endmodule
