// L01-ex085  Priority mux (irq)
// I: irq[3:0]
// O: id[1:0], any
// REL: highest irq index — CPU interrupt cousin
// RUN: icarus, verilator, wafer
// WAFER: alu
// WHY: Mux is a closed Boolean (`sel?d1:d0` or AND-OR) so exactly one data path drives `y`.
// CLK: No clock. `y` tracks inputs in the same timestep (Icarus #1 delay is only TB spacing; Wafer combo settle).
// FAIL: Both d0 and d1 changing with sel → intermediate glitch. `sel=X` makes `y=X`.
// DEBUG: Truth-table two vectors. Wafer ALU lab. GTKWave: a,b,y should be simultaneous.
module l01_ex085 (input [3:0] irq, output [1:0] id, output any);
  assign any = |irq;
  assign id = irq[3]?2'd3:irq[2]?2'd2:irq[1]?2'd1:2'd0;
endmodule

`ifdef SIM
module tb;
  reg [3:0] irq;
  wire [1:0] id; wire any;
  l01_ex085 dut(.irq(irq),.id(id),.any(any));
  initial begin
    irq=4'b1010; #1; if(id!==2'd3) $fatal;

    $display("L-PASS l01_ex085");
    $finish;
  end
endmodule
`endif
