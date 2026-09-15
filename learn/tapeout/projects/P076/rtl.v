module dut (input clk, input rst, input [7:0] din, output reg [7:0] dout, output valid);
  reg [1:0] ph;
  assign valid = (ph==2'd3);
  always @(posedge clk) begin
    if (rst) begin ph<=0; dout<=0; end
    else begin
      ph<=ph+1'b1;
      if (ph==2'd3) dout<=din;
    end
  end
endmodule
