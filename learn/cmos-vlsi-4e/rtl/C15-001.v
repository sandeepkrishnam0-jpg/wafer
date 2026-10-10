// C15-001  Scan flop
// I: clk, rst, se, d, si
// O: q
// REL: if rst q<=0 else q<= se?si:d
module cmos_c15_001 (input clk, input rst, input se, input d, input si, output reg q);
  always @(posedge clk) begin
    if (rst) q <= 1'b0;
    else if (se) q <= si;
    else q <= d;
  end
endmodule
