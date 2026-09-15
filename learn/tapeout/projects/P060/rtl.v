module dut (input signed [15:0] x, output signed [7:0] q);
  wire signed [15:0] s = x >>> 4;
  assign q = (s>127)?8'sd127:(s<-128)?-8'sd128:s[7:0];
endmodule
