// Lesson sheet — flip-flop with enable. Blink is the free-running counter. Do not merge them.
// I: clk, rst, en, d   O: q   REL: on posedge, reset→0 else if en then q<=d.
module dff_en (
  input clk,
  input rst,
  input en,
  input d,
  output reg q
);
  always @(posedge clk) begin
    if (rst) q <= 1'b0;
    else if (en) q <= d;
  end
endmodule
