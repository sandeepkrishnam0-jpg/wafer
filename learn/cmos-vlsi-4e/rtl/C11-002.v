// C11-002  Equality and greater
// I: a[7:0], b[7:0]
// O: eq, gt
// REL: eq=(a==b), gt=(a>b) unsigned
module cmos_c11_002 (input [7:0] a, input [7:0] b, output eq, output gt);
  assign eq = (a == b);
  assign gt = (a > b);
endmodule
