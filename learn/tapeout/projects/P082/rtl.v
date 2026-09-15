module dut (input clk, input rst, input nmi, input ack, output reg pending);
  always @(posedge clk) begin
    if (rst) pending<=0;
    else if (ack) pending<=0;
    else if (nmi) pending<=1;
  end
endmodule
