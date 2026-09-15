module dut (input clk, input rst, input go, output reg fail, output reg done);
  reg [7:0] mem [0:3];
  reg [2:0] ph; reg [1:0] idx; reg run;
  integer i;
  initial for(i=0;i<4;i=i+1) mem[i]=8'hXX;
  always @(posedge clk) begin
    if (rst) begin fail<=0; done<=0; ph<=0; idx<=0; run<=0; end
    else if (go) begin run<=1; fail<=0; done<=0; ph<=0; idx<=0; end
    else if (run) begin
      case (ph)
        3'd0: begin mem[idx]<=8'h00; idx<=idx+1'b1; if (idx==2'd3) begin idx<=0; ph<=3'd1; end end
        3'd1: begin if (mem[idx]!==8'h00) fail<=1; idx<=idx+1'b1; if (idx==2'd3) begin idx<=0; ph<=3'd2; end end
        3'd2: begin mem[idx]<=8'hFF; idx<=idx+1'b1; if (idx==2'd3) begin idx<=0; ph<=3'd3; end end
        3'd3: begin if (mem[idx]!==8'hFF) fail<=1; idx<=idx+1'b1; if (idx==2'd3) begin ph<=3'd4; done<=1; run<=0; end end
        default: run<=0;
      endcase
    end
  end
endmodule
