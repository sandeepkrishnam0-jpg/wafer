// L07-ex002  Instruction decode Pico-like
// I: ir[15:0]
// O: op,rd,rs,rt,imm
// REL: op=ir[15:12] rd=ir[11:8] rs=ir[7:4] rt=ir[3:0] imm=ir[7:0]
// RUN: icarus, verilator, wafer
// WAFER: pico
// WHY: CPU = PC flop + combo decode of IR + RF/ALU/mem. One instr / posedge in these toys.
// CLK: No clock: pure slices. Wrong if the ISA diagram and the slices disagree.
// FAIL: I-type imm is [7:0] overlapping rs/rt — using rt instead of imm on LDI.
// DEBUG: Probe pc, ir, op, gpio, uart_stb. Wafer PicoSoC: HELLO then pc loops at 15.
module l07_ex002 (input [15:0] ir, output [3:0] op, output [3:0] rd, output [3:0] rs, output [3:0] rt, output [7:0] imm);
  assign op = ir[15:12];
  assign rd = ir[11:8];
  assign rs = ir[7:4];
  assign rt = ir[3:0];
  assign imm = ir[7:0];
endmodule

`ifdef SIM
module tb;
  reg clk;
  reg [15:0] ir;
  wire [3:0] op,rd,rs,rt; wire [7:0] imm;
  l07_ex002 dut(.ir(ir),.op(op),.rd(rd),.rs(rs),.rt(rt),.imm(imm));
  initial clk = 1'b0;
  always #5 clk = ~clk;
  initial begin
    ir=16'h7148; #1; if(op!==4'h7 || rd!==4'h1 || imm!==8'h48) $fatal;

    $display("L-PASS l07_ex002");
    $finish;
  end
endmodule
`endif
