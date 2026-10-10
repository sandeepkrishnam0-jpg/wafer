// C10-004  Enabled flop
// I: clk, rst, en, d
// O: q
// REL: if rst q<=0 else if en q<=d else hold
module cmos_c10_004 (input clk, input rst, input en, input d, output reg q);
  always @(posedge clk) begin
    if (rst) q <= 1'b0;
    else if (en) q <= d;
  end
endmodule
