// C05-001  Activity-gated datapath
// I: clk, rst, en, a[7:0], b[7:0]
// O: y[7:0]
// REL: if rst y<=0 else if en y<=a+b else hold
module cmos_c05_001 (input clk, input rst, input en, input [7:0] a, input [7:0] b, output reg [7:0] y);
  always @(posedge clk) begin
    if (rst) y <= 8'd0;
    else if (en) y <= a + b;
  end
endmodule
