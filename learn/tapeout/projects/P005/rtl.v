module dut (input [2:0] op, input [7:0] a, input [7:0] b, output reg [7:0] y, output z);
  always @(*) begin
    case (op)
      3'd0: y = a+b; 3'd1: y = a-b; 3'd2: y = a&b; 3'd3: y = a|b;
      3'd4: y = a^b; 3'd5: y = ~a; 3'd6: y = a<<1; default: y = a;
    endcase
  end
  assign z = (y==8'd0);
endmodule
