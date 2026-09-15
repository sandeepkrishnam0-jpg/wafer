module dut (input clk, input rst, input push, input pop, input [7:0] wdata, output [7:0] rdata, output empty);
  reg [7:0] mem [0:7]; reg [3:0] sp;
  assign empty=(sp==0); assign rdata=(sp==0)?8'd0:mem[sp-1];
  always @(posedge clk) begin
    if (rst) sp<=0;
    else if (push && sp!=8) begin mem[sp]<=wdata; sp<=sp+1'b1; end
    else if (pop && sp!=0) sp<=sp-1'b1;
  end
endmodule
