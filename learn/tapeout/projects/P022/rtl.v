module dut (input clk, input rst, output tick);
  parameter DIV = 4;
  reg [3:0] c;
  assign tick = (c==DIV-1);
  always @(posedge clk) if (rst) c<=0; else c<= tick ? 4'd0 : c+1'b1;
endmodule
