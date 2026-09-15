module dut (input clk, input rst, input issue, input drain, output busy_n);
  reg [3:0] c;
  assign busy_n = (c==0);
  always @(posedge clk) begin
    if (rst) c<=0;
    else begin
      case ({issue,drain})
        2'b10: if (c!=4'hF) c<=c+1'b1;
        2'b01: if (c!=0) c<=c-1'b1;
        default: c<=c;
      endcase
    end
  end
endmodule
