module dut (input clk, input rst, input wr, input rd, input [7:0] wdata,
   output [7:0] rdata, output empty, output full);
  reg [7:0] mem [0:7];
  reg [2:0] wptr,rptr; reg [3:0] cnt;
  integer i; initial for(i=0;i<8;i=i+1) mem[i]=0;
  assign empty=(cnt==0); assign full=(cnt==8); assign rdata=mem[rptr];
  always @(posedge clk) begin
    if (rst) begin wptr<=0; rptr<=0; cnt<=0; end
    else begin
      if (wr && !full) begin mem[wptr]<=wdata; wptr<=wptr+1'b1; cnt<=cnt+1'b1; end
      if (rd && !empty) begin rptr<=rptr+1'b1; cnt<=cnt-1'b1; end
    end
  end
endmodule
