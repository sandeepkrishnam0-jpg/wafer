// C10-006  4-bit shift register
// I: clk, rst, sin
// O: q[3:0]
// REL: q <= {q[2:0], sin} after reset 0
module cmos_c10_006 (input clk, input rst, input sin, output reg [3:0] q);
  always @(posedge clk) begin
    if (rst) q <= 4'b0;
    else q <= {q[2:0], sin};
  end
endmodule
