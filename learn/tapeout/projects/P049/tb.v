`timescale 1ns/1ps
module tb;
  reg [15:0] ir;
  wire [3:0] op,rd,rs,rt; wire [7:0] imm;
  dut dut(.ir(ir),.op(op),.rd(rd),.rs(rs),.rt(rt),.imm(imm));
  initial begin
    ir=16'h7148; #1; if(op!==4'h7||imm!==8'h48) $fatal;

    $display("PASS P049");
    $finish;
  end
endmodule
