// C11-004  ALU slice
// I: op[1:0], a[7:0], b[7:0]
// O: y[7:0]
// REL: 0 add, 1 and, 2 or, 3 xor
module cmos_c11_004 (input [1:0] op, input [7:0] a, input [7:0] b, output reg [7:0] y);
  always @(*) begin
    case (op)
      2'd0: y = a + b;
      2'd1: y = a & b;
      2'd2: y = a | b;
      default: y = a ^ b;
    endcase
  end
endmodule
