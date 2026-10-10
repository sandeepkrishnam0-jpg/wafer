// C10-008  2-flop synchronizer
// I: clk, rst, async_in
// O: q
// REL: q is async_in delayed two posedges
module cmos_c10_008 (input clk, input rst, input async_in, output q);
  reg s0, s1;
  always @(posedge clk) begin
    if (rst) begin s0 <= 1'b0; s1 <= 1'b0; end
    else begin s0 <= async_in; s1 <= s0; end
  end
  assign q = s1;
endmodule
