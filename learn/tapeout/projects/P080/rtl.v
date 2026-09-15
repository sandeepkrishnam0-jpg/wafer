module dut (input clk, input rst, input noisy, output reg clean);
  reg s0;
  always @(posedge clk) begin
    if (rst) begin s0<=0; clean<=0; end
    else begin
      s0<=noisy;
      if (s0==noisy) clean<=s0;
    end
  end
endmodule
