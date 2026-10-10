// C15-003  Sticky error latch
// I: clk, rst, err_in
// O: err
// REL: set on err_in, clear only on rst
module cmos_c15_003 (input clk, input rst, input err_in, output reg err);
  always @(posedge clk) begin
    if (rst) err <= 1'b0;
    else if (err_in) err <= 1'b1;
  end
endmodule
