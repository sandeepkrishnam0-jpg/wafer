module dut (input clk, input rst, output tick);
  reg [3:0] c;
  assign tick=(c==4'hF);
  always @(posedge clk) if (rst) c<=0; else c<=c+1'b1;
endmodule
