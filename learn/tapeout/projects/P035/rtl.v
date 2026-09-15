module dut (input clk, input rst, input go, input [7:0] dout, input miso,
   output reg sclk, output mosi, output done, output reg [7:0] din);
  reg [3:0] n; reg [7:0] sh; reg busy;
  assign mosi=sh[7]; assign done=~busy;
  always @(posedge clk) begin
    if (rst) begin busy<=0; n<=0; sclk<=0; sh<=0; din<=0; end
    else if (!busy) begin sclk<=0; if (go) begin sh<=dout; busy<=1; n<=0; end end
    else begin
      sclk<=~sclk;
      if (sclk==1) begin
        sh<={sh[6:0],miso}; n<=n+1'b1;
        if (n==4'd7) begin busy<=0; din<={sh[6:0],miso}; end
      end
    end
  end
endmodule
