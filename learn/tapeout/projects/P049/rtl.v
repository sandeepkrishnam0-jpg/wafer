module dut (input [15:0] ir, output [3:0] op, output [3:0] rd, output [3:0] rs, output [3:0] rt, output [7:0] imm);
  assign op=ir[15:12]; assign rd=ir[11:8]; assign rs=ir[7:4]; assign rt=ir[3:0]; assign imm=ir[7:0];
endmodule
