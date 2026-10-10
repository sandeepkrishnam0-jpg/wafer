// C09-006  Full adder
// I: a, b, cin
// O: sum, cout
// REL: {cout,sum} = a+b+cin
module cmos_c09_006 (input a, input b, input cin, output sum, output cout);
  assign {cout, sum} = a + b + cin;
endmodule
