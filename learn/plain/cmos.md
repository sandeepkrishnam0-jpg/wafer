# CMOS track — plain-language solutions

These are original problems for the Weste & Harris 4th-edition outline. They are not the book's exercises.

## C01-001 — CMOS inverter (logic)

### Where this lives

You are inside one CMOS gate. A pMOS switch sits on the top and an nMOS switch sits on the bottom. Together they make a strong 0 or a strong 1.

### Why you are doing this

You are building “CMOS inverter (logic)”.

The job, in one sentence: y = NOT a

Why this exists in a chip: A CMOS inverter is a pMOS pull-up and nMOS pull-down. At the logic level that is a complement.

When the output may change: No clock. y tracks a in the same timestep.

The mistake people make: Leaving y floating (no driver) is the switch-level equivalent of both transistors off.

### The math

The law you must make true (engineers call it REL): y = NOT a

Time model: there is no memory. The outputs are a plain function of the inputs right now. Change an input and the output follows in the same moment. Write y = f(inputs). There is no q[n+1].

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

The header says: 1-bit a.
a — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.

### Outputs

The header says: 1-bit y.
y — the result this block must show. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name cmos_c01_001. The checker looks up that exact name.

This one does not remember. Use assign, so the output is tied to the inputs like a light tied to switches. Do not build a flip-flop.

Make this true for every input, not just the three sample rows: y = NOT a.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module cmos_c01_001, line by line:

assign y = ~a. The left side is not a notebook. It is recomputed whenever the right side changes. ~ flips every bit.

### Solution code

```verilog
// C01-001  CMOS inverter (logic)
// I: 1-bit a
// O: 1-bit y
// REL: y = NOT a
module cmos_c01_001 (input a, output y);
  assign y = ~a;
endmodule
```
## C01-002 — Restoring buffer

### Where this lives

You are inside one CMOS gate. A pMOS switch sits on the top and an nMOS switch sits on the bottom. Together they make a strong 0 or a strong 1.

### Why you are doing this

You are building “Restoring buffer”.

The job, in one sentence: y = a

Why this exists in a chip: Two inverters restore a full level. One inverter does not.

When the output may change: No clock.

The mistake people make: A single pass transistor does not restore; this problem is the restored case.

### The math

The law you must make true (engineers call it REL): y = a

Time model: there is no memory. The outputs are a plain function of the inputs right now. Change an input and the output follows in the same moment. Write y = f(inputs). There is no q[n+1].

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

### Inputs

The header says: 1-bit a.
a — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.

### Outputs

The header says: 1-bit y.
y — the result this block must show. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name cmos_c01_002. The checker looks up that exact name.

This one does not remember. Use assign, so the output is tied to the inputs like a light tied to switches. Do not build a flip-flop.

Make this true for every input, not just the three sample rows: y = a.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module cmos_c01_002, line by line:

assign y = a. The left side is not a notebook. It is recomputed whenever the right side changes.

### Solution code

```verilog
// C01-002  Restoring buffer
// I: 1-bit a
// O: 1-bit y
// REL: y = a
module cmos_c01_002 (input a, output y);
  assign y = a;
endmodule
```
## C09-001 — NAND2

### Where this lives

You are in the cloud of gates between flip-flops. These finish in the same moment as their inputs. They do not remember.

### Why you are doing this

You are building “NAND2”.

The job, in one sentence: y = ~(a & b)

Why this exists in a chip: Series nMOS, parallel pMOS. Output falls only when both inputs are 1.

When the output may change: No clock.

The mistake people make: Swapping to NOR changes the series stack and the truth table.

### The math

The law you must make true (engineers call it REL): y = ~(a & b)

Time model: there is no memory. The outputs are a plain function of the inputs right now. Change an input and the output follows in the same moment. Write y = f(inputs). There is no q[n+1].

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

The header says: a, b.
a — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.
b — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.

### Outputs

The header says: y.
y — the result this block must show. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name cmos_c09_001. The checker looks up that exact name.

This one does not remember. Use assign, so the output is tied to the inputs like a light tied to switches. Do not build a flip-flop.

Make this true for every input, not just the three sample rows: y = ~(a & b).

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module cmos_c09_001, line by line:

assign y = ~(a & b). The left side is not a notebook. It is recomputed whenever the right side changes. & means AND: 1 only when both sides are 1. ~ flips every bit.

### Solution code

```verilog
// C09-001  NAND2
// I: a, b
// O: y
// REL: y = ~(a & b)
module cmos_c09_001 (input a, input b, output y);
  assign y = ~(a & b);
endmodule
```
## C09-002 — NOR2

### Where this lives

You are in the cloud of gates between flip-flops. These finish in the same moment as their inputs. They do not remember.

### Why you are doing this

You are building “NOR2”.

The job, in one sentence: y = ~(a | b)

Why this exists in a chip: Parallel nMOS, series pMOS. Either input high pulls y down.

When the output may change: No clock.

The mistake people make: NOR is slower to rise (series pMOS) than NAND is to fall. Logic still matches the table.

### The math

The law you must make true (engineers call it REL): y = ~(a | b)

Time model: there is no memory. The outputs are a plain function of the inputs right now. Change an input and the output follows in the same moment. Write y = f(inputs). There is no q[n+1].

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

The header says: a, b.
a — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.
b — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.

### Outputs

The header says: y.
y — the result this block must show. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name cmos_c09_002. The checker looks up that exact name.

This one does not remember. Use assign, so the output is tied to the inputs like a light tied to switches. Do not build a flip-flop.

Make this true for every input, not just the three sample rows: y = ~(a | b).

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module cmos_c09_002, line by line:

assign y = ~(a | b). The left side is not a notebook. It is recomputed whenever the right side changes. | means OR: 1 when either side is 1. ~ flips every bit.

### Solution code

```verilog
// C09-002  NOR2
// I: a, b
// O: y
// REL: y = ~(a | b)
module cmos_c09_002 (input a, input b, output y);
  assign y = ~(a | b);
endmodule
```
## C09-003 — AOI21

### Where this lives

You are in the cloud of gates between flip-flops. These finish in the same moment as their inputs. They do not remember.

### Why you are doing this

You are building “AOI21”.

The job, in one sentence: y = ~((a & b) | c)

Why this exists in a chip: And-or-invert is one complex gate: fewer stages than NAND+NOR.

When the output may change: No clock.

The mistake people make: Forgetting the outer invert yields AO21, not AOI21.

### The math

The law you must make true (engineers call it REL): y = ~((a & b) | c)

Time model: there is no memory. The outputs are a plain function of the inputs right now. Change an input and the output follows in the same moment. Write y = f(inputs). There is no q[n+1].

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

The header says: a, b, c.
a — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.
b — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.
c — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.

### Outputs

The header says: y.
y — the result this block must show. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name cmos_c09_003. The checker looks up that exact name.

This one does not remember. Use assign, so the output is tied to the inputs like a light tied to switches. Do not build a flip-flop.

Make this true for every input, not just the three sample rows: y = ~((a & b) | c).

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module cmos_c09_003, line by line:

assign y = ~((a & b) | c). The left side is not a notebook. It is recomputed whenever the right side changes. & means AND: 1 only when both sides are 1. | means OR: 1 when either side is 1. ~ flips every bit.

### Solution code

```verilog
// C09-003  AOI21
// I: a, b, c
// O: y
// REL: y = ~((a & b) | c)
module cmos_c09_003 (input a, input b, input c, output y);
  assign y = ~((a & b) | c);
endmodule
```
## C09-004 — OAI21

### Where this lives

You are in the cloud of gates between flip-flops. These finish in the same moment as their inputs. They do not remember.

### Why you are doing this

You are building “OAI21”.

The job, in one sentence: y = ~((a | b) & c)

Why this exists in a chip: Or-and-invert is the dual complex gate.

When the output may change: No clock.

The mistake people make: Dual of AOI is not the same Boolean function.

### The math

The law you must make true (engineers call it REL): y = ~((a | b) & c)

Time model: there is no memory. The outputs are a plain function of the inputs right now. Change an input and the output follows in the same moment. Write y = f(inputs). There is no q[n+1].

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

The header says: a, b, c.
a — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.
b — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.
c — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.

### Outputs

The header says: y.
y — the result this block must show. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name cmos_c09_004. The checker looks up that exact name.

This one does not remember. Use assign, so the output is tied to the inputs like a light tied to switches. Do not build a flip-flop.

Make this true for every input, not just the three sample rows: y = ~((a | b) & c).

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module cmos_c09_004, line by line:

assign y = ~((a | b) & c). The left side is not a notebook. It is recomputed whenever the right side changes. & means AND: 1 only when both sides are 1. | means OR: 1 when either side is 1. ~ flips every bit.

### Solution code

```verilog
// C09-004  OAI21
// I: a, b, c
// O: y
// REL: y = ~((a | b) & c)
module cmos_c09_004 (input a, input b, input c, output y);
  assign y = ~((a | b) & c);
endmodule
```
## C09-005 — 2:1 mux

### Where this lives

You are in the cloud of gates between flip-flops. These finish in the same moment as their inputs. They do not remember.

### Why you are doing this

You are building “2:1 mux”.

The job, in one sentence: y = sel ? d1 : d0

Why this exists in a chip: A mux is a transmission-gate or AOI network. Select must be a data input, never a clock.

When the output may change: No clock.

The mistake people make: Using sel as a clock is a glitch hazard.

### The math

The law you must make true (engineers call it REL): y = sel ? d1 : d0

Time model: there is no memory. The outputs are a plain function of the inputs right now. Change an input and the output follows in the same moment. Write y = f(inputs). There is no q[n+1].

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

### Inputs

The header says: sel, d0, d1.
sel — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.
d0 — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.
d1 — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.

### Outputs

The header says: y.
y — the result this block must show. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name cmos_c09_005. The checker looks up that exact name.

This one does not remember. Use assign, so the output is tied to the inputs like a light tied to switches. Do not build a flip-flop.

Make this true for every input, not just the three sample rows: y = sel ? d1 : d0.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module cmos_c09_005, line by line:

assign y = sel ? d1 : d0. The left side is not a notebook. It is recomputed whenever the right side changes. cond ? yes : no is a tiny if.

### Solution code

```verilog
// C09-005  2:1 mux
// I: sel, d0, d1
// O: y
// REL: y = sel ? d1 : d0
module cmos_c09_005 (input sel, input d0, input d1, output y);
  assign y = sel ? d1 : d0;
endmodule
```
## C09-006 — Full adder

### Where this lives

You are in the cloud of gates between flip-flops. These finish in the same moment as their inputs. They do not remember.

### Why you are doing this

You are building “Full adder”.

The job, in one sentence: {cout,sum} = a+b+cin

Why this exists in a chip: Mirror adder / majority carry. Sum is the odd parity of three bits.

When the output may change: No clock. Carry is combo — a ripple chain is a long path.

The mistake people make: Dropping cin makes a half adder. STA will miss a 32-bit ripple.

### The math

The law you must make true (engineers call it REL): {cout,sum} = a+b+cin

Time model: there is no memory. The outputs are a plain function of the inputs right now. Change an input and the output follows in the same moment. Write y = f(inputs). There is no q[n+1].

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

### Inputs

The header says: a, b, cin.
a — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.
b — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.
cin — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.

### Outputs

The header says: sum, cout.
sum — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.
cout — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name cmos_c09_006. The checker looks up that exact name.

This one does not remember. Use assign, so the output is tied to the inputs like a light tied to switches. Do not build a flip-flop.

Make this true for every input, not just the three sample rows: {cout,sum} = a+b+cin.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module cmos_c09_006, line by line:

assign {cout, sum} = a + b + cin. The left side is not a notebook. It is recomputed whenever the right side changes. + is binary addition.

### Solution code

```verilog
// C09-006  Full adder
// I: a, b, cin
// O: sum, cout
// REL: {cout,sum} = a+b+cin
module cmos_c09_006 (input a, input b, input cin, output sum, output cout);
  assign {cout, sum} = a + b + cin;
endmodule
```
## C09-007 — 4-bit ripple sum

### Where this lives

You are in the cloud of gates between flip-flops. These finish in the same moment as their inputs. They do not remember.

### Why you are doing this

You are building “4-bit ripple sum”.

The job, in one sentence: {cout,sum} = a+b

Why this exists in a chip: Each bit is a full adder. Delay grows with N (logical effort of the carry chain).

When the output may change: No clock. This is the unpipelined critical path.

The mistake people make: An 8-bit result assigned to 4 bits silently drops cout.

### The math

The law you must make true (engineers call it REL): {cout,sum} = a+b

Time model: there is no memory. The outputs are a plain function of the inputs right now. Change an input and the output follows in the same moment. Write y = f(inputs). There is no q[n+1].

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

### Inputs

The header says: a[3:0], b[3:0].
a — an input. The tester changes it. You only read it. It is 4 bits, a whole number from 0 to 15.
b — an input. The tester changes it. You only read it. It is 4 bits, a whole number from 0 to 15.

### Outputs

The header says: sum[3:0], cout.
sum — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 4 bits, a whole number from 0 to 15.
cout — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name cmos_c09_007. The checker looks up that exact name.

This one does not remember. Use assign, so the output is tied to the inputs like a light tied to switches. Do not build a flip-flop.

Make this true for every input, not just the three sample rows: {cout,sum} = a+b.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module cmos_c09_007, line by line:

assign {cout, sum} = a + b. The left side is not a notebook. It is recomputed whenever the right side changes. + is binary addition.

### Solution code

```verilog
// C09-007  4-bit ripple sum
// I: a[3:0], b[3:0]
// O: sum[3:0], cout
// REL: {cout,sum} = a+b
module cmos_c09_007 (input [3:0] a, input [3:0] b, output [3:0] sum, output cout);
  assign {cout, sum} = a + b;
endmodule
```
## C09-008 — Majority of 3

### Where this lives

You are in the cloud of gates between flip-flops. These finish in the same moment as their inputs. They do not remember.

### Why you are doing this

You are building “Majority of 3”.

The job, in one sentence: y = 1 if at least two inputs are 1

Why this exists in a chip: Carry of a full adder is a majority gate.

When the output may change: No clock.

The mistake people make: XOR is not majority.

### The math

The law you must make true (engineers call it REL): y = 1 if at least two inputs are 1

Time model: there is no memory. The outputs are a plain function of the inputs right now. Change an input and the output follows in the same moment. Write y = f(inputs). There is no q[n+1].

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

The header says: a, b, c.
a — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.
b — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.
c — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.

### Outputs

The header says: y.
y — the result this block must show. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name cmos_c09_008. The checker looks up that exact name.

This one does not remember. Use assign, so the output is tied to the inputs like a light tied to switches. Do not build a flip-flop.

Make this true for every input, not just the three sample rows: y = 1 if at least two inputs are 1.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module cmos_c09_008, line by line:

assign y = (a & b) | (b & c) | (a & c). The left side is not a notebook. It is recomputed whenever the right side changes. & means AND: 1 only when both sides are 1. | means OR: 1 when either side is 1.

### Solution code

```verilog
// C09-008  Majority of 3
// I: a, b, c
// O: y
// REL: y = 1 if at least two inputs are 1
module cmos_c09_008 (input a, input b, input c, output y);
  assign y = (a & b) | (b & c) | (a & c);
endmodule
```
## C09-009 — Even parity of 4

### Where this lives

You are in the cloud of gates between flip-flops. These finish in the same moment as their inputs. They do not remember.

### Why you are doing this

You are building “Even parity of 4”.

The job, in one sentence: p = d[3]^d[2]^d[1]^d[0]

Why this exists in a chip: Parity is an XOR tree. Used for cheap error detection, not correction.

When the output may change: No clock.

The mistake people make: Odd vs even: forgetting one bit flips the check.

### The math

The law you must make true (engineers call it REL): p = d[3]^d[2]^d[1]^d[0]

Time model: there is no memory. The outputs are a plain function of the inputs right now. Change an input and the output follows in the same moment. Write y = f(inputs). There is no q[n+1].

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

The header says: d[3:0].
d — the data coming in, the value you might store or compute on. It is 4 bits, a whole number from 0 to 15.

### Outputs

The header says: p.
p — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name cmos_c09_009. The checker looks up that exact name.

This one does not remember. Use assign, so the output is tied to the inputs like a light tied to switches. Do not build a flip-flop.

Make this true for every input, not just the three sample rows: p = d[3]^d[2]^d[1]^d[0].

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module cmos_c09_009, line by line:

assign p = ^d. The left side is not a notebook. It is recomputed whenever the right side changes. ^ means XOR: 1 when the bits are different.

### Solution code

```verilog
// C09-009  Even parity of 4
// I: d[3:0]
// O: p
// REL: p = d[3]^d[2]^d[1]^d[0]
module cmos_c09_009 (input [3:0] d, output p);
  assign p = ^d;
endmodule
```
## C10-001 — D flip-flop

### Where this lives

You are on a clock edge. This is the notebook that keeps one bit until the next tick.

### Why you are doing this

You are building “D flip-flop”.

The job, in one sentence: q <= d on posedge

Why this exists in a chip: A flip-flop is two latches (master-slave) or a pulse-triggered register. Sample on the edge.

When the output may change: q changes only on posedge. Hold d stable for setup/hold around that edge.

The mistake people make: Blocking = inside the edge races with other flops. No reset means X until the first edge.

### The math

The law you must make true (engineers call it REL): q <= d on posedge

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

### Inputs

The header says: clk, d.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
d — the data coming in, the value you might store or compute on. It is one bit, so it is only 0 or 1.

### Outputs

The header says: q.
q — the result this block must show. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name cmos_c10_001. The checker looks up that exact name.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: q <= d on posedge.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module cmos_c10_001, line by line:

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

### Solution code

```verilog
// C10-001  D flip-flop
// I: clk, d
// O: q
// REL: q <= d on posedge
module cmos_c10_001 (input clk, input d, output reg q);
  always @(posedge clk) q <= d;
endmodule
```
## C10-002 — DFF, sync reset

### Where this lives

You are on a clock edge. This is the notebook that keeps one bit until the next tick.

### Why you are doing this

You are building “DFF, sync reset”.

The job, in one sentence: on posedge, q<=0 if rst else q<=d

Why this exists in a chip: Synchronous reset is just a mux in front of the slave. It needs a clock edge.

When the output may change: rst is sampled on posedge. It is not an async clear pin.

The mistake people make: Expecting q to fall the moment rst rises, with no clock, fails.

### The math

The law you must make true (engineers call it REL): on posedge, q<=0 if rst else q<=d

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

### Inputs

The header says: clk, rst, d.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
d — the data coming in, the value you might store or compute on. It is one bit, so it is only 0 or 1.

### Outputs

The header says: q.
q — the result this block must show. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name cmos_c10_002. The checker looks up that exact name.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: on posedge, q<=0 if rst else q<=d.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module cmos_c10_002, line by line:

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) q <= 1'b0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else q <= d. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

### Solution code

```verilog
// C10-002  DFF, sync reset
// I: clk, rst, d
// O: q
// REL: on posedge, q<=0 if rst else q<=d
module cmos_c10_002 (input clk, input rst, input d, output reg q);
  always @(posedge clk) begin
    if (rst) q <= 1'b0;
    else q <= d;
  end
endmodule
```
## C10-003 — DFF, async reset

### Where this lives

You are on a clock edge. This is the notebook that keeps one bit until the next tick.

### Why you are doing this

You are building “DFF, async reset”.

The job, in one sentence: q<=0 if rst else q<=d on posedge

Why this exists in a chip: Async reset is a transistor path that clears the latch without a clock. Release it synchronously.

When the output may change: q clears immediately when rst is 1, and captures d only on posedge when rst is 0.

The mistake people make: Deasserting rst near a clock edge is a recovery/removal violation.

### The math

The law you must make true (engineers call it REL): q<=0 if rst else q<=d on posedge

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

### Inputs

The header says: clk, rst, d.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
d — the data coming in, the value you might store or compute on. It is one bit, so it is only 0 or 1.

### Outputs

The header says: q.
q — the result this block must show. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name cmos_c10_003. The checker looks up that exact name.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: q<=0 if rst else q<=d on posedge.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module cmos_c10_003, line by line:

always @(posedge clk or posedge rst) begin — run this block when the clock rises or when reset rises. Reset does not wait for the clock. That is an asynchronous reset.

if (rst) q <= 1'b0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else q <= d. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

### Solution code

```verilog
// C10-003  DFF, async reset
// I: clk, rst, d
// O: q
// REL: q<=0 if rst else q<=d on posedge
module cmos_c10_003 (input clk, input rst, input d, output reg q);
  always @(posedge clk or posedge rst) begin
    if (rst) q <= 1'b0;
    else q <= d;
  end
endmodule
```
## C10-004 — Enabled flop

### Where this lives

You are on a clock edge. This is the notebook that keeps one bit until the next tick.

### Why you are doing this

You are building “Enabled flop”.

The job, in one sentence: if rst q<=0 else if en q<=d else hold

Why this exists in a chip: Clock-enable is a feedback mux. Do not AND the clock.

When the output may change: en is sampled on the edge. Gating clk with en glitches.

The mistake people make: Illegal ICG: assign gclk = clk & en.

### The math

The law you must make true (engineers call it REL): if rst q<=0 else if en q<=d else hold

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

### Inputs

The header says: clk, rst, en, d.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
en — an enable. The clock still ticks. This bit says whether the stored value may change. It is one bit, so it is only 0 or 1.
d — the data coming in, the value you might store or compute on. It is one bit, so it is only 0 or 1.

### Outputs

The header says: q.
q — the result this block must show. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name cmos_c10_004. The checker looks up that exact name.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: if rst q<=0 else if en q<=d else hold.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module cmos_c10_004, line by line:

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) q <= 1'b0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else if (en) q <= d. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

### Solution code

```verilog
// C10-004  Enabled flop
// I: clk, rst, en, d
// O: q
// REL: if rst q<=0 else if en q<=d else hold
module cmos_c10_004 (input clk, input rst, input en, input d, output reg q);
  always @(posedge clk) begin
    if (rst) q <= 1'b0;
    else if (en) q <= d;
  end
endmodule
```
## C10-005 — Toggle flop

### Where this lives

You are on a clock edge. This is the notebook that keeps one bit until the next tick.

### Why you are doing this

You are building “Toggle flop”.

The job, in one sentence: if rst q<=0 else if t q<=~q

Why this exists in a chip: A T flop is a D flop with d = q ^ t. Divides the clock when t is held 1.

When the output may change: Toggles on posedge only while t is 1.

The mistake people make: Using clk as data into an XOR of q is not a clean divider if t glitches.

### The math

The law you must make true (engineers call it REL): if rst q<=0 else if t q<=~q

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

The header says: clk, rst, t.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
t — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.

### Outputs

The header says: q.
q — the result this block must show. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name cmos_c10_005. The checker looks up that exact name.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: if rst q<=0 else if t q<=~q.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module cmos_c10_005, line by line:

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) q <= 1'b0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else if (t) q <= ~q. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. ~ flips every bit.

### Solution code

```verilog
// C10-005  Toggle flop
// I: clk, rst, t
// O: q
// REL: if rst q<=0 else if t q<=~q
module cmos_c10_005 (input clk, input rst, input t, output reg q);
  always @(posedge clk) begin
    if (rst) q <= 1'b0;
    else if (t) q <= ~q;
  end
endmodule
```
## C10-006 — 4-bit shift register

### Where this lives

You are on a clock edge. This is the notebook that keeps one bit until the next tick.

### Why you are doing this

You are building “4-bit shift register”.

The job, in one sentence: q <= {q[2:0], sin} after reset 0

Why this exists in a chip: A shift register is N flops in series. Scan chains are this structure.

When the output may change: One bit moves per posedge.

The mistake people make: Shifting the wrong direction breaks scan-out order.

### The math

The law you must make true (engineers call it REL): q <= {q[2:0], sin} after reset 0

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

### Inputs

The header says: clk, rst, sin.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
sin — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.

### Outputs

The header says: q[3:0].
q — the result this block must show. It is 4 bits, a whole number from 0 to 15.

### How to solve it

Keep the module name cmos_c10_006. The checker looks up that exact name.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: q <= {q[2:0], sin} after reset 0.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module cmos_c10_006, line by line:

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) q <= 4'b0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else q <= {q[2:0], sin}. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. { } glues bits into one bundle; the left name is the high bits.

### Solution code

```verilog
// C10-006  4-bit shift register
// I: clk, rst, sin
// O: q[3:0]
// REL: q <= {q[2:0], sin} after reset 0
module cmos_c10_006 (input clk, input rst, input sin, output reg [3:0] q);
  always @(posedge clk) begin
    if (rst) q <= 4'b0;
    else q <= {q[2:0], sin};
  end
endmodule
```
## C10-007 — 4-bit counter

### Where this lives

You are on a clock edge. This is the notebook that keeps one bit until the next tick.

### Why you are doing this

You are building “4-bit counter”.

The job, in one sentence: q <= 0 if rst else q+1

Why this exists in a chip: A binary counter is an incrementer in front of a register.

When the output may change: Counts on posedge. Reset is synchronous here.

The mistake people make: A combo incrementer without the flop is not a counter.

### The math

The law you must make true (engineers call it REL): q <= 0 if rst else q+1

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

### Inputs

The header says: clk, rst.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.

### Outputs

The header says: q[3:0].
q — the result this block must show. It is 4 bits, a whole number from 0 to 15.

### How to solve it

Keep the module name cmos_c10_007. The checker looks up that exact name.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: q <= 0 if rst else q+1.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module cmos_c10_007, line by line:

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) q <= 4'b0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else q <= q + 4'd1. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. + is binary addition.

### Solution code

```verilog
// C10-007  4-bit counter
// I: clk, rst
// O: q[3:0]
// REL: q <= 0 if rst else q+1
module cmos_c10_007 (input clk, input rst, output reg [3:0] q);
  always @(posedge clk) begin
    if (rst) q <= 4'b0;
    else q <= q + 4'd1;
  end
endmodule
```
## C10-008 — 2-flop synchronizer

### Where this lives

You are on a clock edge. This is the notebook that keeps one bit until the next tick.

### Why you are doing this

You are building “2-flop synchronizer”.

The job, in one sentence: q is async_in delayed two posedges

Why this exists in a chip: Two flops cut the metastability window for a single-bit CDC. Not a bus synchronizer.

When the output may change: q updates on posedge of the destination clock only.

The mistake people make: One flop is not enough. A 2FF does not make a multi-bit bus coherent.

### The math

The law you must make true (engineers call it REL): q is async_in delayed two posedges

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

### Inputs

The header says: clk, rst, async_in.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
async_in — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.

### Outputs

The header says: q.
q — the result this block must show. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name cmos_c10_008. The checker looks up that exact name.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: q is async_in delayed two posedges.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module cmos_c10_008, line by line:

reg s0, s1; — storage. A reg keeps its value until a later line writes it.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) begin s0 <= 1'b0; s1 <= 1'b0; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else begin s0 <= async_in; s1 <= s0; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

assign q = s1. The left side is not a notebook. It is recomputed whenever the right side changes.

### Solution code

```verilog
// C10-008  2-flop synchronizer
// I: clk, rst, async_in
// O: q
// REL: q is async_in delayed two posedges
module cmos_c10_008 (input clk, input rst, input async_in, output q);
  reg s0, s1;
  always @(posedge clk) begin
    if (rst) begin s0 <= 1'b0; s1 <= 1'b0; end
    else begin s0 <= async_in; s1 <= s0; end
  end
  assign q = s1;
endmodule
```
## C11-001 — 8-bit adder

### Where this lives

You are in the datapath: the part that adds, compares, and shifts numbers.

### Why you are doing this

You are building “8-bit adder”.

The job, in one sentence: {cout,sum}=a+b

Why this exists in a chip: Datapath add. A prefix/carry-lookahead adder cuts the log-N delay; this problem is the function.

When the output may change: No clock.

The mistake people make: Signed compare on an unsigned sum is a separate bug.

### The math

The law you must make true (engineers call it REL): {cout,sum}=a+b

Time model: there is no memory. The outputs are a plain function of the inputs right now. Change an input and the output follows in the same moment. Write y = f(inputs). There is no q[n+1].

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

### Inputs

The header says: a[7:0], b[7:0].
a — an input. The tester changes it. You only read it. It is 8 bits, a whole number from 0 to 255.
b — an input. The tester changes it. You only read it. It is 8 bits, a whole number from 0 to 255.

### Outputs

The header says: sum[7:0], cout.
sum — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 8 bits, a whole number from 0 to 255.
cout — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name cmos_c11_001. The checker looks up that exact name.

This one does not remember. Use assign, so the output is tied to the inputs like a light tied to switches. Do not build a flip-flop.

Make this true for every input, not just the three sample rows: {cout,sum}=a+b.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module cmos_c11_001, line by line:

assign {cout, sum} = a + b. The left side is not a notebook. It is recomputed whenever the right side changes. + is binary addition.

### Solution code

```verilog
// C11-001  8-bit adder
// I: a[7:0], b[7:0]
// O: sum[7:0], cout
// REL: {cout,sum}=a+b
module cmos_c11_001 (input [7:0] a, input [7:0] b, output [7:0] sum, output cout);
  assign {cout, sum} = a + b;
endmodule
```
## C11-002 — Equality and greater

### Where this lives

You are in the datapath: the part that adds, compares, and shifts numbers.

### Why you are doing this

You are building “Equality and greater”.

The job, in one sentence: eq=(a==b), gt=(a>b) unsigned

Why this exists in a chip: A magnitude comparator is a chain of bitwise tests.

When the output may change: No clock.

The mistake people make: Signed > needs a different circuit. This one is unsigned.

### The math

The law you must make true (engineers call it REL): eq=(a==b), gt=(a>b) unsigned

Time model: there is no memory. The outputs are a plain function of the inputs right now. Change an input and the output follows in the same moment. Write y = f(inputs). There is no q[n+1].

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Compare model: (a == b) is 1 when every bit matches, else 0. (a > b) is ordinary number order on the unsigned value of the bits.

### Inputs

The header says: a[7:0], b[7:0].
a — an input. The tester changes it. You only read it. It is 8 bits, a whole number from 0 to 255.
b — an input. The tester changes it. You only read it. It is 8 bits, a whole number from 0 to 255.

### Outputs

The header says: eq, gt.
eq — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.
gt — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name cmos_c11_002. The checker looks up that exact name.

This one does not remember. Use assign, so the output is tied to the inputs like a light tied to switches. Do not build a flip-flop.

Make this true for every input, not just the three sample rows: eq=(a==b), gt=(a>b) unsigned.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module cmos_c11_002, line by line:

assign eq = (a == b). The left side is not a notebook. It is recomputed whenever the right side changes. == is “are these numbers equal?” and the result is 1 or 0.

assign gt = (a > b). The left side is not a notebook. It is recomputed whenever the right side changes.

### Solution code

```verilog
// C11-002  Equality and greater
// I: a[7:0], b[7:0]
// O: eq, gt
// REL: eq=(a==b), gt=(a>b) unsigned
module cmos_c11_002 (input [7:0] a, input [7:0] b, output eq, output gt);
  assign eq = (a == b);
  assign gt = (a > b);
endmodule
```
## C11-003 — Logical left shift by 1

### Where this lives

You are in the datapath: the part that adds, compares, and shifts numbers.

### Why you are doing this

You are building “Logical left shift by 1”.

The job, in one sentence: y = {a[6:0], 1'b0}

Why this exists in a chip: A shifter is a mux network (barrel) or wiring. Multiply-by-2 unsigned.

When the output may change: No clock.

The mistake people make: Arithmetic right shift sign-extends; this problem does not.

### The math

The law you must make true (engineers call it REL): y = {a[6:0], 1'b0}

Time model: there is no memory. The outputs are a plain function of the inputs right now. Change an input and the output follows in the same moment. Write y = f(inputs). There is no q[n+1].

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

### Inputs

The header says: a[7:0].
a — an input. The tester changes it. You only read it. It is 8 bits, a whole number from 0 to 255.

### Outputs

The header says: y[7:0].
y — the result this block must show. It is 8 bits, a whole number from 0 to 255.

### How to solve it

Keep the module name cmos_c11_003. The checker looks up that exact name.

This one does not remember. Use assign, so the output is tied to the inputs like a light tied to switches. Do not build a flip-flop.

Make this true for every input, not just the three sample rows: y = {a[6:0], 1'b0}.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module cmos_c11_003, line by line:

assign y = {a[6:0], 1'b0}. The left side is not a notebook. It is recomputed whenever the right side changes. { } glues bits into one bundle; the left name is the high bits.

### Solution code

```verilog
// C11-003  Logical left shift by 1
// I: a[7:0]
// O: y[7:0]
// REL: y = {a[6:0], 1'b0}
module cmos_c11_003 (input [7:0] a, output [7:0] y);
  assign y = {a[6:0], 1'b0};
endmodule
```
## C11-004 — ALU slice

### Where this lives

You are in the datapath: the part that adds, compares, and shifts numbers.

### Why you are doing this

You are building “ALU slice”.

The job, in one sentence: 0 add, 1 and, 2 or, 3 xor

Why this exists in a chip: An ALU is a function unit selected by an opcode, the heart of a datapath.

When the output may change: No clock. Missing default infers a latch.

The mistake people make: A latch here fails synthesis and holds a stale y.

### The math

The law you must make true (engineers call it REL): 0 add, 1 and, 2 or, 3 xor

Time model: there is no memory. The outputs are a plain function of the inputs right now. Change an input and the output follows in the same moment. Write y = f(inputs). There is no q[n+1].

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

The header says: op[1:0], a[7:0], b[7:0].
op — an input. The tester changes it. You only read it. It is 2 bits, a whole number from 0 to 3.
a — an input. The tester changes it. You only read it. It is 8 bits, a whole number from 0 to 255.
b — an input. The tester changes it. You only read it. It is 8 bits, a whole number from 0 to 255.

### Outputs

The header says: y[7:0].
y — the result this block must show. It is 8 bits, a whole number from 0 to 255.

### How to solve it

Keep the module name cmos_c11_004. The checker looks up that exact name.

This one does not remember. Use assign, so the output is tied to the inputs like a light tied to switches. Do not build a flip-flop.

Make this true for every input, not just the three sample rows: 0 add, 1 and, 2 or, 3 xor.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module cmos_c11_004, line by line:

always @(*) — recompute whenever any input you read changes. Use = here, not <=. This is still combinational: no memory.

case (op) — pick one branch by the value in the parentheses. Like a menu.

2'd0: y = a + b. A single = updates immediately, which is what you want in combinational always @(*) and not for clocked state. + is binary addition.

2'd1: y = a & b. A single = updates immediately, which is what you want in combinational always @(*) and not for clocked state. & means AND: 1 only when both sides are 1.

2'd2: y = a | b. A single = updates immediately, which is what you want in combinational always @(*) and not for clocked state. | means OR: 1 when either side is 1.

default: y = a ^ b; — the branch for a value you did not list, so an illegal state cannot get stuck.

### Solution code

```verilog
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
```
## C12-001 — 16x8 ROM

### Where this lives

You are in a small memory. A ROM is a printed table. A RAM is mailboxes you can rewrite. A register file is the CPU's handful of named boxes.

### Why you are doing this

You are building “16x8 ROM”.

The job, in one sentence: dout = addr * 3 (constant table)

Why this exists in a chip: A ROM is a decoder plus pull-downs. Here the table is addr*3 so the function is obvious.

When the output may change: No clock. Combinational read.

The mistake people make: An address outside 0..15 wraps in 4 bits; do not expect an error flag.

### The math

The law you must make true (engineers call it REL): dout = addr * 3 (constant table)

Time model: there is no memory. The outputs are a plain function of the inputs right now. Change an input and the output follows in the same moment. Write y = f(inputs). There is no q[n+1].

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Multiply model: product = a × b. A multiply-accumulate (MAC) is the recurrence p[n+1] = p[n] + a[n] × w[n]. That one line is most of a neural-net chip.

### Inputs

The header says: addr[3:0].
addr — an address, the mailbox number. It is 4 bits, a whole number from 0 to 15.

### Outputs

The header says: dout[7:0].
dout — the result this block must show. It is 8 bits, a whole number from 0 to 255.

### How to solve it

Keep the module name cmos_c12_001. The checker looks up that exact name.

This one does not remember. Use assign, so the output is tied to the inputs like a light tied to switches. Do not build a flip-flop.

Make this true for every input, not just the three sample rows: dout = addr * 3 (constant table).

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module cmos_c12_001, line by line:

assign dout = {4'b0, addr} * 8'd3. The left side is not a notebook. It is recomputed whenever the right side changes. * is multiplication. { } glues bits into one bundle; the left name is the high bits.

### Solution code

```verilog
// C12-001  16x8 ROM
// I: addr[3:0]
// O: dout[7:0]
// REL: dout = addr * 3 (constant table)
module cmos_c12_001 (input [3:0] addr, output [7:0] dout);
  assign dout = {4'b0, addr} * 8'd3;
endmodule
```
## C12-002 — 16x8 RAM

### Where this lives

You are in a small memory. A ROM is a printed table. A RAM is mailboxes you can rewrite. A register file is the CPU's handful of named boxes.

### Why you are doing this

You are building “16x8 RAM”.

The job, in one sentence: sync write, combo read of mem[addr]

Why this exists in a chip: SRAM array: wordline, bitlines, sense amp. This model is the RTL contract of that array.

When the output may change: Write commits on posedge when we=1. Read is the current word.

The mistake people make: Reading the address you just wrote in the same cycle is a race if the write is NBA and the read is combo of the old value until the edge.

### The math

The law you must make true (engineers call it REL): sync write, combo read of mem[addr]

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Memory model: M[address] is a stored word. Write: if write-enable is 1 then M[addr] := data. Read: data_out = M[addr].

### Inputs

The header says: clk, we, addr[3:0], din[7:0].
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
we — write enable. 1 means store the data. 0 means leave the mailbox alone. It is one bit, so it is only 0 or 1.
addr — an address, the mailbox number. It is 4 bits, a whole number from 0 to 15.
din — the data coming in, the value you might store or compute on. It is 8 bits, a whole number from 0 to 255.

### Outputs

The header says: dout[7:0].
dout — the result this block must show. It is 8 bits, a whole number from 0 to 255.

### How to solve it

Keep the module name cmos_c12_002. The checker looks up that exact name.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: sync write, combo read of mem[addr].

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module cmos_c12_002, line by line:

reg [7:0] mem [0:15]; — a row of mailboxes (an array of registers). The first brackets are how wide each mailbox is. The second brackets are how many mailboxes.

assign dout = mem[addr]. The left side is not a notebook. It is recomputed whenever the right side changes.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

### Solution code

```verilog
// C12-002  16x8 RAM
// I: clk, we, addr[3:0], din[7:0]
// O: dout[7:0]
// REL: sync write, combo read of mem[addr]
module cmos_c12_002 (input clk, input we, input [3:0] addr, input [7:0] din, output [7:0] dout);
  reg [7:0] mem [0:15];
  assign dout = mem[addr];
  always @(posedge clk) if (we) mem[addr] <= din;
endmodule
```
## C12-003 — 4x8 register file

### Where this lives

You are in a small memory. A ROM is a printed table. A RAM is mailboxes you can rewrite. A register file is the CPU's handful of named boxes.

### Why you are doing this

You are building “4x8 register file”.

The job, in one sentence: sync write port, combo read port

Why this exists in a chip: A register file is a small multiport SRAM. One write, one read.

When the output may change: Write on posedge. Read is combo.

The mistake people make: Same-port write/read conflict: read sees old data until the edge settles.

### The math

The law you must make true (engineers call it REL): sync write port, combo read port

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Memory model: M[address] is a stored word. Write: if write-enable is 1 then M[addr] := data. Read: data_out = M[addr].

### Inputs

The header says: clk, we, wa[1:0], ra[1:0], wd[7:0].
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
we — write enable. 1 means store the data. 0 means leave the mailbox alone. It is one bit, so it is only 0 or 1.
wa — an input. The tester changes it. You only read it. It is 2 bits, a whole number from 0 to 3.
ra — an input. The tester changes it. You only read it. It is 2 bits, a whole number from 0 to 3.
wd — the data coming in, the value you might store or compute on. It is 8 bits, a whole number from 0 to 255.

### Outputs

The header says: rd[7:0].
rd — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 8 bits, a whole number from 0 to 255.

### How to solve it

Keep the module name cmos_c12_003. The checker looks up that exact name.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: sync write port, combo read port.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module cmos_c12_003, line by line:

reg [7:0] rf [0:3]; — a row of mailboxes (an array of registers). The first brackets are how wide each mailbox is. The second brackets are how many mailboxes.

assign rd = rf[ra]. The left side is not a notebook. It is recomputed whenever the right side changes.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

### Solution code

```verilog
// C12-003  4x8 register file
// I: clk, we, wa[1:0], ra[1:0], wd[7:0]
// O: rd[7:0]
// REL: sync write port, combo read port
module cmos_c12_003 (input clk, input we, input [1:0] wa, input [1:0] ra, input [7:0] wd, output [7:0] rd);
  reg [7:0] rf [0:3];
  assign rd = rf[ra];
  always @(posedge clk) if (we) rf[wa] <= wd;
endmodule
```
## C13-001 — Multiply-accumulate

### Where this lives

You are in a MAC, the heart of a neural-net chip. It multiplies two numbers and adds them to a running total.

### Why you are doing this

You are building “Multiply-accumulate”.

The job, in one sentence: if rst y<=0 else if en y<=y+a*b

Why this exists in a chip: A processing element: psum' = psum + a*w. Stationary data cuts SRAM energy.

When the output may change: MAC commits on posedge when en=1.

The mistake people make: A combo multiply without the accumulator is not a MAC. Overflow of 16 bits wraps.

### The math

The law you must make true (engineers call it REL): if rst y<=0 else if en y<=y+a*b

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

Multiply model: product = a × b. A multiply-accumulate (MAC) is the recurrence p[n+1] = p[n] + a[n] × w[n]. That one line is most of a neural-net chip.

### Inputs

The header says: clk, rst, en, a[7:0], b[7:0].
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
en — an enable. The clock still ticks. This bit says whether the stored value may change. It is one bit, so it is only 0 or 1.
a — an input. The tester changes it. You only read it. It is 8 bits, a whole number from 0 to 255.
b — an input. The tester changes it. You only read it. It is 8 bits, a whole number from 0 to 255.

### Outputs

The header says: y[15:0].
y — the result this block must show. It is 16 bits, a whole number from 0 to 65535.

### How to solve it

Keep the module name cmos_c13_001. The checker looks up that exact name.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: if rst y<=0 else if en y<=y+a*b.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module cmos_c13_001, line by line:

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) y <= 16'd0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else if (en) y <= y + a * b. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. + is binary addition. * is multiplication.

### Solution code

```verilog
// C13-001  Multiply-accumulate
// I: clk, rst, en, a[7:0], b[7:0]
// O: y[15:0]
// REL: if rst y<=0 else if en y<=y+a*b
module cmos_c13_001 (input clk, input rst, input en, input [7:0] a, input [7:0] b, output reg [15:0] y);
  always @(posedge clk) begin
    if (rst) y <= 16'd0;
    else if (en) y <= y + a * b;
  end
endmodule
```
## C13-002 — CRC-style running xor

### Where this lives

You are in a MAC, the heart of a neural-net chip. It multiplies two numbers and adds them to a running total.

### Why you are doing this

You are building “CRC-style running xor”.

The job, in one sentence: crc <= 0 if rst else crc ^ din

Why this exists in a chip: A cheap serial checksum. A real CRC uses a polynomial; this problem is the register form.

When the output may change: One bit XORs in per clock.

The mistake people make: Forgetting reset makes the signature depend on X.

### The math

The law you must make true (engineers call it REL): crc <= 0 if rst else crc ^ din

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

The header says: clk, rst, din.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
din — the data coming in, the value you might store or compute on. It is one bit, so it is only 0 or 1.

### Outputs

The header says: crc.
crc — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name cmos_c13_002. The checker looks up that exact name.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: crc <= 0 if rst else crc ^ din.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module cmos_c13_002, line by line:

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) crc <= 1'b0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else crc <= crc ^ din. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. ^ means XOR: 1 when the bits are different.

### Solution code

```verilog
// C13-002  CRC-style running xor
// I: clk, rst, din
// O: crc
// REL: crc <= 0 if rst else crc ^ din
module cmos_c13_002 (input clk, input rst, input din, output reg crc);
  always @(posedge clk) begin
    if (rst) crc <= 1'b0;
    else crc <= crc ^ din;
  end
endmodule
```
## C15-001 — Scan flop

### Where this lives

You are in the test logic. Scan and parity let the factory check the chip after it is built, without a microscope.

### Why you are doing this

You are building “Scan flop”.

The job, in one sentence: if rst q<=0 else q<= se?si:d

Why this exists in a chip: Mux-D scan: se selects scan-in. ATPG then treats logic between flops as combinational.

When the output may change: Shift when se=1, capture when se=0, both on posedge.

The mistake people make: The scan path is short and usually fails hold, not setup.

### The math

The law you must make true (engineers call it REL): if rst q<=0 else q<= se?si:d

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

### Inputs

The header says: clk, rst, se, d, si.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
se — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.
d — the data coming in, the value you might store or compute on. It is one bit, so it is only 0 or 1.
si — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.

### Outputs

The header says: q.
q — the result this block must show. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name cmos_c15_001. The checker looks up that exact name.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: if rst q<=0 else q<= se?si:d.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module cmos_c15_001, line by line:

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) q <= 1'b0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else if (se) q <= si. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else q <= d. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

### Solution code

```verilog
// C15-001  Scan flop
// I: clk, rst, se, d, si
// O: q
// REL: if rst q<=0 else q<= se?si:d
module cmos_c15_001 (input clk, input rst, input se, input d, input si, output reg q);
  always @(posedge clk) begin
    if (rst) q <= 1'b0;
    else if (se) q <= si;
    else q <= d;
  end
endmodule
```
## C15-002 — Parity check

### Where this lives

You are in the test logic. Scan and parity let the factory check the chip after it is built, without a microscope.

### Why you are doing this

You are building “Parity check”.

The job, in one sentence: err = (^data) ^ parity

Why this exists in a chip: A parity checker flags odd disagreement. It does not locate the bit.

When the output may change: No clock. Combo checker.

The mistake people make: Even-parity convention must match the generator or every word looks bad.

### The math

The law you must make true (engineers call it REL): err = (^data) ^ parity

Time model: there is no memory. The outputs are a plain function of the inputs right now. Change an input and the output follows in the same moment. Write y = f(inputs). There is no q[n+1].

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

The header says: data[7:0], parity.
data — the data coming in, the value you might store or compute on. It is 8 bits, a whole number from 0 to 255.
parity — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.

### Outputs

The header says: err.
err — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name cmos_c15_002. The checker looks up that exact name.

This one does not remember. Use assign, so the output is tied to the inputs like a light tied to switches. Do not build a flip-flop.

Make this true for every input, not just the three sample rows: err = (^data) ^ parity.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module cmos_c15_002, line by line:

assign err = (^data) ^ parity. The left side is not a notebook. It is recomputed whenever the right side changes. ^ means XOR: 1 when the bits are different.

### Solution code

```verilog
// C15-002  Parity check
// I: data[7:0], parity
// O: err
// REL: err = (^data) ^ parity
module cmos_c15_002 (input [7:0] data, input parity, output err);
  assign err = (^data) ^ parity;
endmodule
```
## C15-003 — Sticky error latch

### Where this lives

You are in the test logic. Scan and parity let the factory check the chip after it is built, without a microscope.

### Why you are doing this

You are building “Sticky error latch”.

The job, in one sentence: set on err_in, clear only on rst

Why this exists in a chip: Once a checker fires, hold the flag until reset so a one-cycle pulse is not missed.

When the output may change: Sets on the posedge when err_in is 1. rst clears.

The mistake people make: A combo err_in that drops before you sample looks like a pass.

### The math

The law you must make true (engineers call it REL): set on err_in, clear only on rst

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

### Inputs

The header says: clk, rst, err_in.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
err_in — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.

### Outputs

The header says: err.
err — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name cmos_c15_003. The checker looks up that exact name.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: set on err_in, clear only on rst.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module cmos_c15_003, line by line:

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) err <= 1'b0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else if (err_in) err <= 1'b1. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

### Solution code

```verilog
// C15-003  Sticky error latch
// I: clk, rst, err_in
// O: err
// REL: set on err_in, clear only on rst
module cmos_c15_003 (input clk, input rst, input err_in, output reg err);
  always @(posedge clk) begin
    if (rst) err <= 1'b0;
    else if (err_in) err <= 1'b1;
  end
endmodule
```
## C05-001 — Activity-gated datapath

### Where this lives

You are in the power section. The clock still ticks. An enable decides whether the math block does work this cycle. Do not AND the clock with the enable. That makes a broken, skinny clock pulse.

### Why you are doing this

You are building “Activity-gated datapath”.

The job, in one sentence: if rst y<=0 else if en y<=a+b else hold

Why this exists in a chip: Operand isolation / clock enable: do not toggle the adder result into the register when en=0. Power is alpha*C*V^2*f.

When the output may change: en gates the register, not the clock pin.

The mistake people make: AND-gating clk creates a glitch and an untimed clock.

### The math

The law you must make true (engineers call it REL): if rst y<=0 else if en y<=a+b else hold

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

### Inputs

The header says: clk, rst, en, a[7:0], b[7:0].
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
en — an enable. The clock still ticks. This bit says whether the stored value may change. It is one bit, so it is only 0 or 1.
a — an input. The tester changes it. You only read it. It is 8 bits, a whole number from 0 to 255.
b — an input. The tester changes it. You only read it. It is 8 bits, a whole number from 0 to 255.

### Outputs

The header says: y[7:0].
y — the result this block must show. It is 8 bits, a whole number from 0 to 255.

### How to solve it

Keep the module name cmos_c05_001. The checker looks up that exact name.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: if rst y<=0 else if en y<=a+b else hold.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module cmos_c05_001, line by line:

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) y <= 8'd0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else if (en) y <= a + b. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. + is binary addition.

### Solution code

```verilog
// C05-001  Activity-gated datapath
// I: clk, rst, en, a[7:0], b[7:0]
// O: y[7:0]
// REL: if rst y<=0 else if en y<=a+b else hold
module cmos_c05_001 (input clk, input rst, input en, input [7:0] a, input [7:0] b, output reg [7:0] y);
  always @(posedge clk) begin
    if (rst) y <= 8'd0;
    else if (en) y <= a + b;
  end
endmodule
```
