module dut (input clk, input rst, input load_w, input signed [7:0] w, input signed [7:0] a,
   input signed [15:0] psum_in, output reg signed [15:0] psum_out, output reg signed [7:0] a_out);
  reg signed [7:0] wreg;
  always @(posedge clk) begin
    if (rst) begin wreg<=0; psum_out<=0; a_out<=0; end
    else if (load_w) wreg<=w;
    else begin psum_out<=psum_in+(a*wreg); a_out<=a; end
  end
endmodule
