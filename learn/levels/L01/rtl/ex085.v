// L01-ex085  Priority mux (irq)
// I: irq[3:0]
// O: id[1:0], any
// REL: highest irq index — CPU interrupt cousin
// RUN: icarus, verilator, wafer
// WAFER: alu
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
