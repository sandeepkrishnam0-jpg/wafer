// C10-003  DFF, async reset
// I: clk, rst, d
// O: q
// REL: q<=0 if rst else q<=d on posedge
module cmos_c10_003 (input clk, input rst, input d, output reg q);
  always @(posedge clk or posedge rst) begin
    if (rst) q <= 1'b0;
    else q <= d;
  end
endmodule
