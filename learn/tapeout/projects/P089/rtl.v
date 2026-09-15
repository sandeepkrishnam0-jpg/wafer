module dut (input clk, input rst, output ready);
  reg [3:0] c;
  assign ready = (c==4'd8);
  always @(posedge clk) if (rst) c<=0; else if (c!=4'd8) c<=c+1'b1;
endmodule
