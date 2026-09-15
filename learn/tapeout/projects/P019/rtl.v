module dut (input clk, input rst, output reg [3:0] q);
  always @(posedge clk) if (rst) q<=4'b0001; else q<={q[2:0],q[3]};
endmodule
