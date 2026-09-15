module dut (input clk, input rst, input load, input [3:0] tgt, output reg [3:0] pc);
  always @(posedge clk) begin
    if (rst) pc<=0;
    else if (load) pc<=tgt;
    else pc<=pc+1'b1;
  end
endmodule
