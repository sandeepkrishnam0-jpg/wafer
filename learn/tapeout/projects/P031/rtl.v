module dut (input clk, input rst, input din, output hit);
  localparam S0=0;
  localparam S1=1;
  localparam S2=2;
  localparam S3=3;
  reg [1:0] st;
  assign hit=(st==S3);
  always @(posedge clk) begin
    if (rst) st<=S0;
    else case(st)
      S0: st<=din?S1:S0;
      S1: st<=din?S2:S0;
      S2: st<=din?S2:S3;
      S3: st<=din?S1:S0;
      default: st<=S0;
    endcase
  end
endmodule
