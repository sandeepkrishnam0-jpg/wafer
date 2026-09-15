module dut (input clk, input rst, input din, output reg [7:0] q);
  always @(posedge clk) if (rst) q<=0; else q<={din,q[7:1]};
endmodule
