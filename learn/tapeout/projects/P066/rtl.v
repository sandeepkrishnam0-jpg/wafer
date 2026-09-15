module dut (input clk, input rst, input we, output timeout);
  reg [3:0] c;
  assign timeout=(c==4'd8);
  always @(posedge clk) begin
    if (rst || !we) c<=0;
    else if (c!=4'd8) c<=c+1'b1;
  end
endmodule
