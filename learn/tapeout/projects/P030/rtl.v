module dut (input clk, input rst, input din, output hit);
  localparam S0=0;
  localparam S1=1;
  localparam S2=2;
  reg [1:0] st,nx;
  assign hit = (st==S2) && din;
  always @(posedge clk) if (rst) st<=S0; else st<=nx;
  always @(*) begin
    nx=st;
    case(st)
      S0: nx=din?S1:S0;
      S1: nx=din?S1:S2;
      S2: nx=din?S1:S0;
      default: nx=S0;
    endcase
  end
endmodule
