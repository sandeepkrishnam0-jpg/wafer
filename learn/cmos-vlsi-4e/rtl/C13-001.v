// C13-001  Multiply-accumulate
// I: clk, rst, en, a[7:0], b[7:0]
// O: y[15:0]
// REL: if rst y<=0 else if en y<=y+a*b
module cmos_c13_001 (input clk, input rst, input en, input [7:0] a, input [7:0] b, output reg [15:0] y);
  always @(posedge clk) begin
    if (rst) y <= 16'd0;
    else if (en) y <= y + a * b;
  end
endmodule
