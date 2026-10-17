// Notebook with an enable. On the rising clock: reset writes 0, else if en, store d.
// Blink is the free-running counter. Do not merge these files.
// Do not write clk & en. That pulse dies in routing and fails signoff.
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
