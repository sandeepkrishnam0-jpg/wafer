module dut (input clk, input rst, output [7:0] gpio);
  reg [7:0] led;
  assign gpio = led;
  always @(posedge clk) if (rst) led<=0; else led<=led+1'b1;
endmodule
