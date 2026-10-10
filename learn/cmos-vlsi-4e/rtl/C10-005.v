// C10-005  Toggle flop
// I: clk, rst, t
// O: q
// REL: if rst q<=0 else if t q<=~q
module cmos_c10_005 (input clk, input rst, input t, output reg q);
  always @(posedge clk) begin
    if (rst) q <= 1'b0;
    else if (t) q <= ~q;
  end
endmodule
