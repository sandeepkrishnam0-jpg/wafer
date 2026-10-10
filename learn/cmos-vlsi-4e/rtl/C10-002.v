// C10-002  DFF, sync reset
// I: clk, rst, d
// O: q
// REL: on posedge, q<=0 if rst else q<=d
module cmos_c10_002 (input clk, input rst, input d, output reg q);
  always @(posedge clk) begin
    if (rst) q <= 1'b0;
    else q <= d;
  end
endmodule
