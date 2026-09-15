module dut (input [2:0] op, input [31:0] a, input [31:0] b, output [31:0] y);
  assign y = (op==0)?(a+b):(op==1)?(a-b):(op==2)?(a&b):(op==3)?(a|b):(op==4)?(a^b):(op==5)?{31'd0,a<b}:a;
endmodule
