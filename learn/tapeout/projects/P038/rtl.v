module dut (input clk, input rst, output r, output y, output g);
  localparam R=0;
  localparam G=1;
  localparam Y=2;
  reg [1:0] st; reg [2:0] tmr;
  assign r=(st==R); assign g=(st==G); assign y=(st==Y);
  always @(posedge clk) begin
    if (rst) begin st<=R; tmr<=0; end
    else if (tmr==3'd4) begin tmr<=0; case(st) R:st<=G; G:st<=Y; default:st<=R; endcase end
    else tmr<=tmr+1'b1;
  end
endmodule
