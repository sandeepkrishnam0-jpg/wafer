module dut (input clk, input rst, input kick, output bite);
  reg [3:0] t;
  assign bite = (t==0);
  always @(posedge clk) begin
    if (rst || kick) t<=4'hF;
    else if (t!=0) t<=t-1'b1;
  end
endmodule
