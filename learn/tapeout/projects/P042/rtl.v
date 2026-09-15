module dut (input clk, input rst, output [3:0] g);
  reg [3:0] b;
  assign g = b ^ (b>>1);
  always @(posedge clk) if (rst) b<=0; else b<=b+1'b1;
endmodule
