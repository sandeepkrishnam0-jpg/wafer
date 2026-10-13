# Tape-out projects — plain-language notes

## P001 — Inverter (tie to a TT LED)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Inverter (tie to a TT LED)”.

The job, in one sentence: y=~a

Why this exists in a chip: Smallest legal digital cell after buffers. Synthesizes to one INV in any PDK.

When the output may change: No clock in the DUT. TB `#1` only spaces vectors. STA uses a virtual clock on ports. On 2 nm the same combo cloud may miss GHz — pipeline (see P-seq) rather than rewriting the Boolean.

The mistake people make: Driving y as if it stored a value. Leaving a=X. Using it as a clock (glitchy).

### The math

The law you must make true (engineers call it REL): y=~a

Time model: there is no memory. The outputs are a plain function of the inputs right now. Change an input and the output follows in the same moment. Write y = f(inputs). There is no q[n+1].

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

The header says: a.
a — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.

### Outputs

The header says: y.
y — the result this block must show. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one does not remember. Use assign, so the output is tied to the inputs like a light tied to switches. Do not build a flip-flop.

Make this true for every input, not just the three sample rows: y=~a.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

assign y = ~a. The left side is not a notebook. It is recomputed whenever the right side changes. ~ flips every bit.

### Solution code

```verilog
module dut (input a, output y);
  assign y = ~a;
endmodule
```
## P002 — NAND2

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “NAND2”.

The job, in one sentence: y=~(a&b)

Why this exists in a chip: Universal gate: any Boolean can be NAND-only (see L01 XOR-from-NAND).

When the output may change: No clock in the DUT. TB `#1` only spaces vectors. STA uses a virtual clock on ports. On 2 nm the same combo cloud may miss GHz — pipeline (see P-seq) rather than rewriting the Boolean.

The mistake people make: Treating NAND as AND. Two drivers. STA: this is the cell delay unit.

### The math

The law you must make true (engineers call it REL): y=~(a&b)

Time model: there is no memory. The outputs are a plain function of the inputs right now. Change an input and the output follows in the same moment. Write y = f(inputs). There is no q[n+1].

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

The header says: a,b.
a — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.
b — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.

### Outputs

The header says: y.
y — the result this block must show. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one does not remember. Use assign, so the output is tied to the inputs like a light tied to switches. Do not build a flip-flop.

Make this true for every input, not just the three sample rows: y=~(a&b).

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

assign y = ~(a & b). The left side is not a notebook. It is recomputed whenever the right side changes. & means AND: 1 only when both sides are 1. ~ flips every bit.

### Solution code

```verilog
module dut (input a, input b, output y);
  assign y = ~(a & b);
endmodule
```
## P003 — 2:1 mux (IO mux on a TinyTapeout pin)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “2:1 mux (IO mux on a TinyTapeout pin)”.

The job, in one sentence: y=sel?d1:d0

Why this exists in a chip: TT tiles mux debug vs function on few pins. Same mux as L01.

When the output may change: No clock in the DUT. TB `#1` only spaces vectors. STA uses a virtual clock on ports. On 2 nm the same combo cloud may miss GHz — pipeline (see P-seq) rather than rewriting the Boolean.

The mistake people make: sel=X → y=X. Glitch if sel and data change together and y clocks a flop.

### The math

The law you must make true (engineers call it REL): y=sel?d1:d0

Time model: there is no memory. The outputs are a plain function of the inputs right now. Change an input and the output follows in the same moment. Write y = f(inputs). There is no q[n+1].

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

### Inputs

The header says: sel,d0,d1.
sel — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.
d0 — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.
d1 — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.

### Outputs

The header says: y.
y — the result this block must show. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one does not remember. Use assign, so the output is tied to the inputs like a light tied to switches. Do not build a flip-flop.

Make this true for every input, not just the three sample rows: y=sel?d1:d0.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

assign y = sel ? d1 : d0. The left side is not a notebook. It is recomputed whenever the right side changes. cond ? yes : no is a tiny if.

### Solution code

```verilog
module dut (input sel, input d0, input d1, output y);
  assign y = sel ? d1 : d0;
endmodule
```
## P004 — 4-bit adder with carry (ALU slice)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “4-bit adder with carry (ALU slice)”.

The job, in one sentence: {cout,s}=a+b+cin

Why this exists in a chip: Datapath leaf of every CPU/TPU. `{cout,s}` keeps overflow.

When the output may change: No clock in the DUT. TB `#1` only spaces vectors. STA uses a virtual clock on ports. On 2 nm the same combo cloud may miss GHz — pipeline (see P-seq) rather than rewriting the Boolean.

The mistake people make: Using 4-bit `s=a+b` and ignoring cout — wrap. Cin not tied 0.

### The math

The law you must make true (engineers call it REL): {cout,s}=a+b+cin

Time model: there is no memory. The outputs are a plain function of the inputs right now. Change an input and the output follows in the same moment. Write y = f(inputs). There is no q[n+1].

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

### Inputs

The header says: a,b,cin.
a — an input. The tester changes it. You only read it. It is 4 bits, a whole number from 0 to 15.
b — an input. The tester changes it. You only read it. It is 4 bits, a whole number from 0 to 15.
cin — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.

### Outputs

The header says: s,cout.
s — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 4 bits, a whole number from 0 to 15.
cout — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one does not remember. Use assign, so the output is tied to the inputs like a light tied to switches. Do not build a flip-flop.

Make this true for every input, not just the three sample rows: {cout,s}=a+b+cin.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

assign {cout,s} = a + b + cin. The left side is not a notebook. It is recomputed whenever the right side changes. + is binary addition.

### Solution code

```verilog
module dut (input [3:0] a, input [3:0] b, input cin, output [3:0] s, output cout);
  assign {cout,s} = a + b + cin;
endmodule
```
## P005 — 8-bit ALU (Wafer ALU lab as a chip)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “8-bit ALU (Wafer ALU lab as a chip)”.

The job, in one sentence: op selects add/sub/and/or/xor/not/shl; z=(y==0)

Why this exists in a chip: Packed execute stage. Case mux — default must not latch.

When the output may change: No clock in the DUT. TB `#1` only spaces vectors. STA uses a virtual clock on ports. On 2 nm the same combo cloud may miss GHz — pipeline (see P-seq) rather than rewriting the Boolean.

The mistake people make: Missing default latch. z computed from old y. Unlisted op passes a silently.

### The math

The law you must make true (engineers call it REL): op selects add/sub/and/or/xor/not/shl; z=(y==0)

Time model: there is no memory. The outputs are a plain function of the inputs right now. Change an input and the output follows in the same moment. Write y = f(inputs). There is no q[n+1].

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

Subtract model: d = (a − b) mod 2^W. If b is bigger than a, the result wraps. That wrap is the same pattern as two’s-complement negative numbers.

Compare model: (a == b) is 1 when every bit matches, else 0. (a > b) is ordinary number order on the unsigned value of the bits.

Shift model: moving bits left by k places multiplies by 2^k (new bits on the right are 0). Moving right by k divides by 2^k, throwing away the low bits.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

The header says: op,a,b.
op — an input. The tester changes it. You only read it. It is 3 bits, a whole number from 0 to 7.
a — an input. The tester changes it. You only read it. It is 8 bits, a whole number from 0 to 255.
b — an input. The tester changes it. You only read it. It is 8 bits, a whole number from 0 to 255.

### Outputs

The header says: y,z.
y — the result this block must show. It is 8 bits, a whole number from 0 to 255.
z — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one does not remember. Use assign, so the output is tied to the inputs like a light tied to switches. Do not build a flip-flop.

Make this true for every input, not just the three sample rows: op selects add/sub/and/or/xor/not/shl; z=(y==0).

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

always @(*) — recompute whenever any input you read changes. Use = here, not <=. This is still combinational: no memory.

case (op) — pick one branch by the value in the parentheses. Like a menu.

3'd0: y = a+b; 3'd1: y = a-b; 3'd2: y = a&b; 3'd3: y = a|b. A single = updates immediately, which is what you want in combinational always @(*) and not for clocked state. & means AND: 1 only when both sides are 1. | means OR: 1 when either side is 1. + is binary addition. − is subtraction.

3'd4: y = a^b; 3'd5: y = ~a; 3'd6: y = a<<1; default: y = a. A single = updates immediately, which is what you want in combinational always @(*) and not for clocked state. ^ means XOR: 1 when the bits are different. ~ flips every bit. << shifts left (multiply by 2 per place).

assign z = (y==8'd0). The left side is not a notebook. It is recomputed whenever the right side changes. == is “are these numbers equal?” and the result is 1 or 0.

### Solution code

```verilog
module dut (input [2:0] op, input [7:0] a, input [7:0] b, output reg [7:0] y, output z);
  always @(*) begin
    case (op)
      3'd0: y = a+b; 3'd1: y = a-b; 3'd2: y = a&b; 3'd3: y = a|b;
      3'd4: y = a^b; 3'd5: y = ~a; 3'd6: y = a<<1; default: y = a;
    endcase
  end
  assign z = (y==8'd0);
endmodule
```
## P006 — D-flop with sync reset (standard cell FF)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “D-flop with sync reset (standard cell FF)”.

The job, in one sentence: q<=0 if rst else q<=d at posedge

Why this exists in a chip: The storage element the whole PDK is built around. Sync reset maps everywhere.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone.

The mistake people make: No rst → X. Async in RTL but lib pin unused. Sampling q on the launch edge (TB race). Hold fail after CTS on scan.

### The math

The law you must make true (engineers call it REL): q<=0 if rst else q<=d at posedge

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

### Inputs

The header says: clk,rst,d.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
d — the data coming in, the value you might store or compute on. It is one bit, so it is only 0 or 1.

### Outputs

The header says: q.
q — the result this block must show. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: q<=0 if rst else q<=d at posedge.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) q <= 1'b0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else q <= d. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

### Solution code

```verilog
module dut (input clk, input rst, input d, output reg q);
  always @(posedge clk) begin
    if (rst) q <= 1'b0;
    else q <= d;
  end
endmodule
```
## P007 — 8-bit LED counter (blinker tapeout)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “8-bit LED counter (blinker tapeout)”.

The job, in one sentence: led<=led+1

Why this exists in a chip: Canonical first chip: an LED that proves clocks and reset on the board.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone.

The mistake people make: rst polarity on the PCB opposite to RTL. Counter wraps — testers think it died. No activity if clk not reaching the tile.

### The math

The law you must make true (engineers call it REL): led<=led+1

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

### Inputs

The header says: clk,rst.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.

### Outputs

The header says: led[7:0].
led — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 8 bits, a whole number from 0 to 255.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: led<=led+1.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) led <= 8'd0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else led <= led + 8'd1. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. + is binary addition.

### Solution code

```verilog
module dut (input clk, input rst, output reg [7:0] led);
  always @(posedge clk) begin
    if (rst) led <= 8'd0;
    else led <= led + 8'd1;
  end
endmodule
```
## P008 — Clock enable flop (not a gated clock)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Clock enable flop (not a gated clock)”.

The job, in one sentence: q holds unless en at posedge

Why this exists in a chip: Correct low-power form: clock still toggles; enable is data. NVIDIA uses ICG *cells*, not AND gates.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone.

The mistake people make: AND-gating clk (see P041) glitches. en=0 expected hold, not reset. Enable arriving after D (setup on en).

### The math

The law you must make true (engineers call it REL): q holds unless en at posedge

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

### Inputs

The header says: clk,rst,en,d.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
en — an enable. The clock still ticks. This bit says whether the stored value may change. It is one bit, so it is only 0 or 1.
d — the data coming in, the value you might store or compute on. It is one bit, so it is only 0 or 1.

### Outputs

The header says: q.
q — the result this block must show. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: q holds unless en at posedge.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) q <= 1'b0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else if (en) q <= d. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

### Solution code

```verilog
module dut (input clk, input rst, input en, input d, output reg q);
  always @(posedge clk) begin
    if (rst) q <= 1'b0;
    else if (en) q <= d;
  end
endmodule
```
## P009 — PWM (analog-ish pin from digital)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “PWM (analog-ish pin from digital)”.

The job, in one sentence: pwm=(cnt<duty); cnt++

Why this exists in a chip: Duty cycle without a DAC. Motor/LED on TT or a GPU fan-control cousin.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone. PWM frequency = clk/256.

The mistake people make: Unsigned compare. duty=0 always 0. Filtering on the pin is analog, not in GDS of this block.

### The math

The law you must make true (engineers call it REL): pwm=(cnt<duty); cnt++

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

### Inputs

The header says: clk,rst,duty[7:0].
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
duty — an input. The tester changes it. You only read it. It is 8 bits, a whole number from 0 to 255.

### Outputs

The header says: pwm.
pwm — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: pwm=(cnt<duty); cnt++.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

reg [7:0] cnt; — storage. A reg keeps its value until a later line writes it.

assign pwm = (cnt < duty). The left side is not a notebook. It is recomputed whenever the right side changes.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

### Solution code

```verilog
module dut (input clk, input rst, input [7:0] duty, output pwm);
  reg [7:0] cnt;
  assign pwm = (cnt < duty);
  always @(posedge clk) if (rst) cnt<=0; else cnt<=cnt+1'b1;
endmodule
```
## P010 — Shift register / UART cousin

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Shift register / UART cousin”.

The job, in one sentence: q<={q[6:0],din}

Why this exists in a chip: Datapath of UART/SPI. Eight flops with neighbor wiring — CTS still one clock.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone.

The mistake people make: Bit-reversed concat. din setup to the first flop. Scan stitching later (P064) changes this netlist.

### The math

The law you must make true (engineers call it REL): q<={q[6:0],din}

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

### Inputs

The header says: clk,rst,din.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
din — the data coming in, the value you might store or compute on. It is one bit, so it is only 0 or 1.

### Outputs

The header says: q[7:0].
q — the result this block must show. It is 8 bits, a whole number from 0 to 255.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: q<={q[6:0],din}.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) q <= 8'd0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else q <= {q[6:0], din}. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. { } glues bits into one bundle; the left name is the high bits.

### Solution code

```verilog
module dut (input clk, input rst, input din, output reg [7:0] q);
  always @(posedge clk) begin
    if (rst) q <= 8'd0;
    else q <= {q[6:0], din};
  end
endmodule
```
## P011 — Equality 8-bit (address hit)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Equality 8-bit (address hit)”.

The job, in one sentence: eq=(a==b)

Why this exists in a chip: Address comparators in caches (P055) and MMIO decode (P025).

When the output may change: No clock in the DUT. TB `#1` only spaces vectors. STA uses a virtual clock on ports. On 2 nm the same combo cloud may miss GHz — pipeline (see P-seq) rather than rewriting the Boolean.

The mistake people make: X==X is 0 in `==`. Use `===` only in TB. Case vs casex.

### The math

The law you must make true (engineers call it REL): eq=(a==b)

Time model: there is no memory. The outputs are a plain function of the inputs right now. Change an input and the output follows in the same moment. Write y = f(inputs). There is no q[n+1].

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Compare model: (a == b) is 1 when every bit matches, else 0. (a > b) is ordinary number order on the unsigned value of the bits.

### Inputs

The header says: a,b.
a — an input. The tester changes it. You only read it. It is 8 bits, a whole number from 0 to 255.
b — an input. The tester changes it. You only read it. It is 8 bits, a whole number from 0 to 255.

### Outputs

The header says: eq.
eq — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one does not remember. Use assign, so the output is tied to the inputs like a light tied to switches. Do not build a flip-flop.

Make this true for every input, not just the three sample rows: eq=(a==b).

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

assign eq = (a==b). The left side is not a notebook. It is recomputed whenever the right side changes. == is “are these numbers equal?” and the result is 1 or 0.

### Solution code

```verilog
module dut (input [7:0] a, input [7:0] b, output eq);
  assign eq = (a==b);
endmodule
```
## P012 — Priority encoder 8-to-3 (IRQ)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Priority encoder 8-to-3 (IRQ)”.

The job, in one sentence: highest set bit index

Why this exists in a chip: Interrupt controller leaf. Same as L01.

When the output may change: No clock in the DUT. TB `#1` only spaces vectors. STA uses a virtual clock on ports. On 2 nm the same combo cloud may miss GHz — pipeline (see P-seq) rather than rewriting the Boolean.

The mistake people make: Two bits set: must pick highest. valid=0 must not be used as a vector.

### The math

The law you must make true (engineers call it REL): highest set bit index

Time model: there is no memory. The outputs are a plain function of the inputs right now. Change an input and the output follows in the same moment. Write y = f(inputs). There is no q[n+1].

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

The header says: d[7:0].
d — the data coming in, the value you might store or compute on. It is 8 bits, a whole number from 0 to 255.

### Outputs

The header says: id,valid.
id — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 3 bits, a whole number from 0 to 7.
valid — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one does not remember. Use assign, so the output is tied to the inputs like a light tied to switches. Do not build a flip-flop.

Make this true for every input, not just the three sample rows: highest set bit index.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

assign valid = |d. The left side is not a notebook. It is recomputed whenever the right side changes. | means OR: 1 when either side is 1.

assign id = d[7]?3'd7:d[6]?3'd6:d[5]?3'd5:d[4]?3'd4:d[3]?3'd3:d[2]?3'd2:d[1]?3'd1:3'd0. The left side is not a notebook. It is recomputed whenever the right side changes. cond ? yes : no is a tiny if.

### Solution code

```verilog
module dut (input [7:0] d, output [2:0] id, output valid);
  assign valid = |d;
  assign id = d[7]?3'd7:d[6]?3'd6:d[5]?3'd5:d[4]?3'd4:d[3]?3'd3:d[2]?3'd2:d[1]?3'd1:3'd0;
endmodule
```
## P013 — Popcount 8 (Hamming — crypto/TPU helper)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Popcount 8 (Hamming — crypto/TPU helper)”.

The job, in one sentence: c = number of 1s

Why this exists in a chip: Used in NPUs and ECC. Combo add tree.

When the output may change: No clock in the DUT. TB `#1` only spaces vectors. STA uses a virtual clock on ports. On 2 nm the same combo cloud may miss GHz — pipeline (see P-seq) rather than rewriting the Boolean.

The mistake people make: Width of c too small (need 4 bits for 8). Signed vs unsigned a.

### The math

The law you must make true (engineers call it REL): c = number of 1s

Time model: there is no memory. The outputs are a plain function of the inputs right now. Change an input and the output follows in the same moment. Write y = f(inputs). There is no q[n+1].

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

### Inputs

The header says: a.
a — an input. The tester changes it. You only read it. It is 8 bits, a whole number from 0 to 255.

### Outputs

The header says: c[3:0].
c — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 4 bits, a whole number from 0 to 15.

### How to solve it

Keep the module name that is already in the stub.

This one does not remember. Use assign, so the output is tied to the inputs like a light tied to switches. Do not build a flip-flop.

Make this true for every input, not just the three sample rows: c = number of 1s.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

assign c = a[0]+a[1]+a[2]+a[3]+a[4]+a[5]+a[6]+a[7]. The left side is not a notebook. It is recomputed whenever the right side changes. + is binary addition.

### Solution code

```verilog
module dut (input [7:0] a, output [3:0] c);
  assign c = a[0]+a[1]+a[2]+a[3]+a[4]+a[5]+a[6]+a[7];
endmodule
```
## P014 — 7-segment decoder

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “7-segment decoder”.

The job, in one sentence: active-high abcdefg

Why this exists in a chip: Board bring-up display. Pure ROM mux.

When the output may change: No clock in the DUT. TB `#1` only spaces vectors. STA uses a virtual clock on ports. On 2 nm the same combo cloud may miss GHz — pipeline (see P-seq) rather than rewriting the Boolean.

The mistake people make: Wrong active level vs the PCB. bcd>9 blank vs 'E'.

### The math

The law you must make true (engineers call it REL): active-high abcdefg

Time model: there is no memory. The outputs are a plain function of the inputs right now. Change an input and the output follows in the same moment. Write y = f(inputs). There is no q[n+1].

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Compare model: (a == b) is 1 when every bit matches, else 0. (a > b) is ordinary number order on the unsigned value of the bits.

### Inputs

The header says: bcd[3:0].
bcd — an input. The tester changes it. You only read it. It is 4 bits, a whole number from 0 to 15.

### Outputs

The header says: seg[6:0].
seg — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 7 bits, a whole number from 0 to 127.

### How to solve it

Keep the module name that is already in the stub.

This one does not remember. Use assign, so the output is tied to the inputs like a light tied to switches. Do not build a flip-flop.

Make this true for every input, not just the three sample rows: active-high abcdefg.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

assign seg = (bcd==0)?7'b1111110:(bcd==1)?7'b0110000:(bcd==2)?7'b1101101:. The left side is not a notebook. It is recomputed whenever the right side changes. cond ? yes : no is a tiny if. == is “are these numbers equal?” and the result is 1 or 0.

(bcd = =3)?7'b1111001:(bcd==4)?7'b0110011:(bcd==5)?7'b1011011:. A single = updates immediately, which is what you want in combinational always @(*) and not for clocked state. cond ? yes : no is a tiny if. == is “are these numbers equal?” and the result is 1 or 0.

(bcd = =6)?7'b1011111:(bcd==7)?7'b1110000:(bcd==8)?7'b1111111:. A single = updates immediately, which is what you want in combinational always @(*) and not for clocked state. cond ? yes : no is a tiny if. == is “are these numbers equal?” and the result is 1 or 0.

(bcd = =9)?7'b1111011:7'b0000000. A single = updates immediately, which is what you want in combinational always @(*) and not for clocked state. cond ? yes : no is a tiny if.

### Solution code

```verilog
module dut (input [3:0] bcd, output [6:0] seg);
  assign seg = (bcd==0)?7'b1111110:(bcd==1)?7'b0110000:(bcd==2)?7'b1101101:
               (bcd==3)?7'b1111001:(bcd==4)?7'b0110011:(bcd==5)?7'b1011011:
               (bcd==6)?7'b1011111:(bcd==7)?7'b1110000:(bcd==8)?7'b1111111:
               (bcd==9)?7'b1111011:7'b0000000;
endmodule
```
## P015 — Saturating add 8 (audio/NPU)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Saturating add 8 (audio/NPU)”.

The job, in one sentence: y=min(a+b,255)

Why this exists in a chip: Prevents wrap in DSP. Needs a 9-bit sum.

When the output may change: No clock in the DUT. TB `#1` only spaces vectors. STA uses a virtual clock on ports. On 2 nm the same combo cloud may miss GHz — pipeline (see P-seq) rather than rewriting the Boolean.

The mistake people make: Saturating after wrapping the 8-bit result — too late. Signed sat is a different spec.

### The math

The law you must make true (engineers call it REL): y=min(a+b,255)

Time model: there is no memory. The outputs are a plain function of the inputs right now. Change an input and the output follows in the same moment. Write y = f(inputs). There is no q[n+1].

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

### Inputs

The header says: a,b.
a — an input. The tester changes it. You only read it. It is 8 bits, a whole number from 0 to 255.
b — an input. The tester changes it. You only read it. It is 8 bits, a whole number from 0 to 255.

### Outputs

The header says: y.
y — the result this block must show. It is 8 bits, a whole number from 0 to 255.

### How to solve it

Keep the module name that is already in the stub.

This one does not remember. Use assign, so the output is tied to the inputs like a light tied to switches. Do not build a flip-flop.

Make this true for every input, not just the three sample rows: y=min(a+b,255).

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

wire [8:0] t = a + b; — a wire name for a value that is computed, not stored.

assign y = t[8] ? 8'hFF : t[7:0]. The left side is not a notebook. It is recomputed whenever the right side changes. cond ? yes : no is a tiny if.

### Solution code

```verilog
module dut (input [7:0] a, input [7:0] b, output [7:0] y);
  wire [8:0] t = a + b;
  assign y = t[8] ? 8'hFF : t[7:0];
endmodule
```
## P016 — Mod-10 BCD digit

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Mod-10 BCD digit”.

The job, in one sentence: 0..9 wrap

Why this exists in a chip: Clock divider / stopwatch. Off-by-one is the classic FSM bug.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone.

The mistake people make: `==10` never wraps if q is 4-bit max 15 but you compare wrong. Board testers expect 1 Hz — need a prescaler (P045).

### The math

The law you must make true (engineers call it REL): 0..9 wrap

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

Compare model: (a == b) is 1 when every bit matches, else 0. (a > b) is ordinary number order on the unsigned value of the bits.

### Inputs

The header says: clk,rst.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.

### Outputs

The header says: q[3:0].
q — the result this block must show. It is 4 bits, a whole number from 0 to 15.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: 0..9 wrap.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) q <= 0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else q <= (q==4'd9) ? 4'd0 : q+1'b1. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. + is binary addition. cond ? yes : no is a tiny if. == is “are these numbers equal?” and the result is 1 or 0.

### Solution code

```verilog
module dut (input clk, input rst, output reg [3:0] q);
  always @(posedge clk) begin
    if (rst) q<=0;
    else q <= (q==4'd9) ? 4'd0 : q+1'b1;
  end
endmodule
```
## P017 — PISO (load a byte, shift out)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “PISO (load a byte, shift out)”.

The job, in one sentence: load captures; else shift; s=q[0]

Why this exists in a chip: UART TX datapath without the bit FSM (P021 adds it).

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone.

The mistake people make: load while shifting corrupts the frame. s sampled on load edge is old LSB.

### The math

The law you must make true (engineers call it REL): load captures; else shift; s=q[0]

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

### Inputs

The header says: clk,rst,load,p[7:0].
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
load — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.
p — an input. The tester changes it. You only read it. It is 8 bits, a whole number from 0 to 255.

### Outputs

The header says: s.
s — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: load captures; else shift; s=q[0].

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

reg [7:0] q; — storage. A reg keeps its value until a later line writes it.

assign s = q[0]. The left side is not a notebook. It is recomputed whenever the right side changes.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) q <= 0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else if (load) q <= p. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else q <= {1'b0,q[7:1]}. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. { } glues bits into one bundle; the left name is the high bits.

### Solution code

```verilog
module dut (input clk, input rst, input load, input [7:0] p, output s);
  reg [7:0] q;
  assign s = q[0];
  always @(posedge clk) begin
    if (rst) q<=0;
    else if (load) q<=p;
    else q<={1'b0,q[7:1]};
  end
endmodule
```
## P018 — SIPO (serial to byte)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “SIPO (serial to byte)”.

The job, in one sentence: UART RX cousin

Why this exists in a chip: Assemble a byte. Overlap with P010 direction.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone.

The mistake people make: Wrong shift direction vs the TX. No bit counter — TB must count 8 itself.

### The math

The law you must make true (engineers call it REL): UART RX cousin

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

### Inputs

The header says: clk,rst,din.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
din — the data coming in, the value you might store or compute on. It is one bit, so it is only 0 or 1.

### Outputs

The header says: q[7:0].
q — the result this block must show. It is 8 bits, a whole number from 0 to 255.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: UART RX cousin.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

### Solution code

```verilog
module dut (input clk, input rst, input din, output reg [7:0] q);
  always @(posedge clk) if (rst) q<=0; else q<={din,q[7:1]};
endmodule
```
## P019 — Ring counter (one-hot stepper)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Ring counter (one-hot stepper)”.

The job, in one sentence: rotate one-hot

Why this exists in a chip: Simple sequenced enables (scan, time-mux pads).

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone.

The mistake people make: Reset to 0000 instead of 0001 → stays dead. Two-hots from SEU — no Hamming here.

### The math

The law you must make true (engineers call it REL): rotate one-hot

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

### Inputs

The header says: clk,rst.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.

### Outputs

The header says: q[3:0].
q — the result this block must show. It is 4 bits, a whole number from 0 to 15.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: rotate one-hot.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

### Solution code

```verilog
module dut (input clk, input rst, output reg [3:0] q);
  always @(posedge clk) if (rst) q<=4'b0001; else q<={q[2:0],q[3]};
endmodule
```
## P020 — Divide-by-2 (clock divider — careful)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Divide-by-2 (clock divider — careful)”.

The job, in one sentence: toggles each posedge

Why this exists in a chip: Teaching divider. Do **not** use clk_div as a second chip clock without STA treating it as generated.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone. clk_div is a data pin unless declared create_generated_clock.

The mistake people make: Using clk_div as a clock without SDC → hold/setup lies. 50% duty only if posedge-toggled.

### The math

The law you must make true (engineers call it REL): toggles each posedge

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

The header says: clk,rst.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.

### Outputs

The header says: clk_div.
clk_div — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: toggles each posedge.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

### Solution code

```verilog
module dut (input clk, input rst, output reg clk_div);
  always @(posedge clk) if (rst) clk_div<=0; else clk_div<=~clk_div;
endmodule
```
## P021 — UART TX 8N1 (Wafer UART as silicon)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “UART TX 8N1 (Wafer UART as silicon)”.

The job, in one sentence: 10-bit shift; idle tx=1; start bit 0

Why this exists in a chip: First serial bring-up on a TT board. Same RTL as L06/Wafer.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone. Lab baud = 1 bit/clk. Real silicon: put P022 baud tick in front.

The mistake people make: Sample tx on the start posedge (still 1). start while busy dropped. LSB vs MSB. PCB UART needs a real baud clock.

### The math

The law you must make true (engineers call it REL): 10-bit shift; idle tx=1; start bit 0

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

Compare model: (a == b) is 1 when every bit matches, else 0. (a > b) is ordinary number order on the unsigned value of the bits.

### Inputs

The header says: clk,rst,start,data.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
start — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.
data — the data coming in, the value you might store or compute on. It is 8 bits, a whole number from 0 to 255.

### Outputs

The header says: tx,busy.
tx — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.
busy — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: 10-bit shift; idle tx=1; start bit 0.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

reg [3:0] bit_idx; reg [9:0] sh; reg busy_r; — storage. A reg keeps its value until a later line writes it.

assign tx = busy_r ? sh[0] : 1'b1. The left side is not a notebook. It is recomputed whenever the right side changes. cond ? yes : no is a tiny if.

assign busy = busy_r. The left side is not a notebook. It is recomputed whenever the right side changes.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) begin busy_r <= 0; bit_idx<=0; sh<=10'h3FF; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else if (!busy_r) begin — the next question, asked only if the earlier ifs were no.

if (start) begin sh <= {1'b1,data,1'b0}; busy_r<=1; bit_idx<=0; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. { } glues bits into one bundle; the left name is the high bits.

end else begin

sh <= {1'b1,sh[9:1]}; bit_idx<=bit_idx+1'b1. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. + is binary addition. { } glues bits into one bundle; the left name is the high bits.

if (bit_idx==4'd9) busy_r <= 0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

### Solution code

```verilog
module dut (input clk, input rst, input start, input [7:0] data, output tx, output busy);
  reg [3:0] bit_idx; reg [9:0] sh; reg busy_r;
  assign tx = busy_r ? sh[0] : 1'b1;
  assign busy = busy_r;
  always @(posedge clk) begin
    if (rst) begin busy_r<=0; bit_idx<=0; sh<=10'h3FF; end
    else if (!busy_r) begin
      if (start) begin sh<={1'b1,data,1'b0}; busy_r<=1; bit_idx<=0; end
    end else begin
      sh<={1'b1,sh[9:1]}; bit_idx<=bit_idx+1'b1;
      if (bit_idx==4'd9) busy_r<=0;
    end
  end
endmodule
```
## P022 — Baud tick (UART prescaler)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Baud tick (UART prescaler)”.

The job, in one sentence: tick 1-cycle every DIV clocks

Why this exists in a chip: Turns 50 MHz TT clock into 115200-ish. DIV is a parameter in real IP.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone. tick is a enable, not a clock.

The mistake people make: Off-by-one DIV. Using tick as clk (generated clock hell). Drift vs USB-UART bridge.

### The math

The law you must make true (engineers call it REL): tick 1-cycle every DIV clocks

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

Subtract model: d = (a − b) mod 2^W. If b is bigger than a, the result wraps. That wrap is the same pattern as two’s-complement negative numbers.

Compare model: (a == b) is 1 when every bit matches, else 0. (a > b) is ordinary number order on the unsigned value of the bits.

### Inputs

The header says: clk,rst.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.

### Outputs

The header says: tick.
tick — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: tick 1-cycle every DIV clocks.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

parameter DIV = 4; — a named constant, like writing “S0 means 0” on the board so the states have names.

reg [3:0] c; — storage. A reg keeps its value until a later line writes it.

assign tick = (c==DIV-1). The left side is not a notebook. It is recomputed whenever the right side changes. − is subtraction. == is “are these numbers equal?” and the result is 1 or 0.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

### Solution code

```verilog
module dut (input clk, input rst, output tick);
  parameter DIV = 4;
  reg [3:0] c;
  assign tick = (c==DIV-1);
  always @(posedge clk) if (rst) c<=0; else c<= tick ? 4'd0 : c+1'b1;
endmodule
```
## P023 — GPIO MMIO register

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “GPIO MMIO register”.

The job, in one sentence: we stores pads

Why this exists in a chip: Wishbone GPIO slave without the bus FSM — Wafer Wishbone cousin.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone.

The mistake people make: we not aligned to posedge. CPU thinks store landed. Pin drive strength is a PDK IO cell, not this flop.

### The math

The law you must make true (engineers call it REL): we stores pads

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

### Inputs

The header says: clk,rst,we,wdata.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
we — write enable. 1 means store the data. 0 means leave the mailbox alone. It is one bit, so it is only 0 or 1.
wdata — the data coming in, the value you might store or compute on. It is 8 bits, a whole number from 0 to 255.

### Outputs

The header says: gpio.
gpio — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 8 bits, a whole number from 0 to 255.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: we stores pads.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

### Solution code

```verilog
module dut (input clk, input rst, input we, input [7:0] wdata, output reg [7:0] gpio);
  always @(posedge clk) if (rst) gpio<=0; else if (we) gpio<=wdata;
endmodule
```
## P024 — Wishbone-style GPIO slave with addr

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Wishbone-style GPIO slave with addr”.

The job, in one sentence: we&&addr==0 captures

Why this exists in a chip: SoC map leaf. Silent drop if addr wrong — #1 firmware bug.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone.

The mistake people make: addr not 0. Decoder overlap with P025. we pulse 0-time in combo TB.

### The math

The law you must make true (engineers call it REL): we&&addr==0 captures

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Compare model: (a == b) is 1 when every bit matches, else 0. (a > b) is ordinary number order on the unsigned value of the bits.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

The header says: clk,rst,we,addr,data.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
we — write enable. 1 means store the data. 0 means leave the mailbox alone. It is one bit, so it is only 0 or 1.
addr — an address, the mailbox number. It is 8 bits, a whole number from 0 to 255.
data — the data coming in, the value you might store or compute on. It is 8 bits, a whole number from 0 to 255.

### Outputs

The header says: gpio.
gpio — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 8 bits, a whole number from 0 to 255.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: we&&addr==0 captures.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

### Solution code

```verilog
module dut (input clk, input rst, input we, input [7:0] addr, input [7:0] data, output reg [7:0] gpio);
  always @(posedge clk) if (rst) gpio<=0; else if (we && addr==8'd0) gpio<=data;
endmodule
```
## P025 — Address decoder 4 slaves

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Address decoder 4 slaves”.

The job, in one sentence: one-hot by addr[7:6]

Why this exists in a chip: SoC interconnect combo. Must be one-hot.

When the output may change: No clock in the DUT. TB `#1` only spaces vectors. STA uses a virtual clock on ports. On 2 nm the same combo cloud may miss GHz — pipeline (see P-seq) rather than rewriting the Boolean.

The mistake people make: Wrong slice (using [1:0]) stacks slaves. sel used as clocks.

### The math

The law you must make true (engineers call it REL): one-hot by addr[7:6]

Time model: there is no memory. The outputs are a plain function of the inputs right now. Change an input and the output follows in the same moment. Write y = f(inputs). There is no q[n+1].

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Shift model: moving bits left by k places multiplies by 2^k (new bits on the right are 0). Moving right by k divides by 2^k, throwing away the low bits.

### Inputs

The header says: addr[7:0].
addr — an address, the mailbox number. It is 8 bits, a whole number from 0 to 255.

### Outputs

The header says: sel[3:0].
sel — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 4 bits, a whole number from 0 to 15.

### How to solve it

Keep the module name that is already in the stub.

This one does not remember. Use assign, so the output is tied to the inputs like a light tied to switches. Do not build a flip-flop.

Make this true for every input, not just the three sample rows: one-hot by addr[7:6].

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

assign sel = 4'b0001 << addr[7:6]. The left side is not a notebook. It is recomputed whenever the right side changes. << shifts left (multiply by 2 per place).

### Solution code

```verilog
module dut (input [7:0] addr, output [3:0] sel);
  assign sel = 4'b0001 << addr[7:6];
endmodule
```
## P026 — Sync FIFO 8×8

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Sync FIFO 8×8”.

The job, in one sentence: circular buffer, cnt

Why this exists in a chip: Clock-domain *same* FIFO. CDC needs P043 instead.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone.

The mistake people make: wr when full (drop). rd when empty (stale). wr&&rd last-slot cnt order. Uninit mem without initial.

### The math

The law you must make true (engineers call it REL): circular buffer, cnt

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

Subtract model: d = (a − b) mod 2^W. If b is bigger than a, the result wraps. That wrap is the same pattern as two’s-complement negative numbers.

Memory model: M[address] is a stored word. Write: if write-enable is 1 then M[addr] := data. Read: data_out = M[addr].

Compare model: (a == b) is 1 when every bit matches, else 0. (a > b) is ordinary number order on the unsigned value of the bits.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

The header says: clk,rst,wr,rd,wdata.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
wr — write enable. 1 means store the data. 0 means leave the mailbox alone. It is one bit, so it is only 0 or 1.
rd — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.
wdata — the data coming in, the value you might store or compute on. It is 8 bits, a whole number from 0 to 255.

### Outputs

The header says: rdata,empty,full.
rdata — the result this block must show. It is 8 bits, a whole number from 0 to 255.
empty — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.
full — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: circular buffer, cnt.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

reg [7:0] mem [0:7]; — a row of mailboxes (an array of registers). The first brackets are how wide each mailbox is. The second brackets are how many mailboxes.

reg [2:0] wptr,rptr; reg [3:0] cnt; — storage. A reg keeps its value until a later line writes it.

integer i; initial for(i=0;i<8;i=i+1) mem[i]=0; — a loop counter used at time 0 to clear memory. It is not a chip pin.

assign empty = (cnt==0); assign full=(cnt==8); assign rdata=mem[rptr]. The left side is not a notebook. It is recomputed whenever the right side changes. == is “are these numbers equal?” and the result is 1 or 0.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) begin wptr <= 0; rptr<=0; cnt<=0; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else — the leftover case, when every if above was no.

if (wr && !full) begin mem[wptr] <= wdata; wptr<=wptr+1'b1; cnt<=cnt+1'b1; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. + is binary addition.

if (rd && !empty) begin rptr <= rptr+1'b1; cnt<=cnt-1'b1; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. + is binary addition. − is subtraction.

### Solution code

```verilog
module dut (input clk, input rst, input wr, input rd, input [7:0] wdata,
   output [7:0] rdata, output empty, output full);
  reg [7:0] mem [0:7];
  reg [2:0] wptr,rptr; reg [3:0] cnt;
  integer i; initial for(i=0;i<8;i=i+1) mem[i]=0;
  assign empty=(cnt==0); assign full=(cnt==8); assign rdata=mem[rptr];
  always @(posedge clk) begin
    if (rst) begin wptr<=0; rptr<=0; cnt<=0; end
    else begin
      if (wr && !full) begin mem[wptr]<=wdata; wptr<=wptr+1'b1; cnt<=cnt+1'b1; end
      if (rd && !empty) begin rptr<=rptr+1'b1; cnt<=cnt-1'b1; end
    end
  end
endmodule
```
## P027 — 16×8 RAM (async read)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “16×8 RAM (async read)”.

The job, in one sentence: write posedge; combo read

Why this exists in a chip: FPGA BRAM is often sync read (extra cycle) — mismatch if you port this blindly.

When the output may change: Write @ posedge. Read same cycle may be OLD until NBA. Silicon SRAM wrapper differs per node.

The mistake people make: Async read + write same addr TB race. X if no initial on Icarus without loop.

### The math

The law you must make true (engineers call it REL): write posedge; combo read

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

Memory model: M[address] is a stored word. Write: if write-enable is 1 then M[addr] := data. Read: data_out = M[addr].

### Inputs

The header says: clk,we,addr,wdata.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
we — write enable. 1 means store the data. 0 means leave the mailbox alone. It is one bit, so it is only 0 or 1.
addr — an address, the mailbox number. It is 4 bits, a whole number from 0 to 15.
wdata — the data coming in, the value you might store or compute on. It is 8 bits, a whole number from 0 to 255.

### Outputs

The header says: rdata.
rdata — the result this block must show. It is 8 bits, a whole number from 0 to 255.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: write posedge; combo read.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

reg [7:0] mem [0:15]; — a row of mailboxes (an array of registers). The first brackets are how wide each mailbox is. The second brackets are how many mailboxes.

integer i; initial for(i=0;i<16;i=i+1) mem[i]=0; — a loop counter used at time 0 to clear memory. It is not a chip pin.

assign rdata = mem[addr]. The left side is not a notebook. It is recomputed whenever the right side changes.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

### Solution code

```verilog
module dut (input clk, input we, input [3:0] addr, input [7:0] wdata, output [7:0] rdata);
  reg [7:0] mem [0:15];
  integer i; initial for(i=0;i<16;i=i+1) mem[i]=0;
  assign rdata = mem[addr];
  always @(posedge clk) if (we) mem[addr]<=wdata;
endmodule
```
## P028 — Register file 8×8 1W2R

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Register file 8×8 1W2R”.

The job, in one sentence: CPU RF

Why this exists in a chip: PicoSoC-style RF. Bypass not included (same-cycle read of wa is old).

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone. reads combo.

The mistake people make: wa==ra1 write: TB expecting new data this cycle fails. x0 tied 0 not modeled.

### The math

The law you must make true (engineers call it REL): CPU RF

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

Memory model: M[address] is a stored word. Write: if write-enable is 1 then M[addr] := data. Read: data_out = M[addr].

### Inputs

The header says: clk,we,wa,ra1,ra2,wd.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
we — write enable. 1 means store the data. 0 means leave the mailbox alone. It is one bit, so it is only 0 or 1.
wa — an input. The tester changes it. You only read it. It is 3 bits, a whole number from 0 to 7.
ra1 — an input. The tester changes it. You only read it. It is 3 bits, a whole number from 0 to 7.
ra2 — an input. The tester changes it. You only read it. It is 3 bits, a whole number from 0 to 7.
wd — the data coming in, the value you might store or compute on. It is 8 bits, a whole number from 0 to 255.

### Outputs

The header says: rd1,rd2.
rd1 — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 8 bits, a whole number from 0 to 255.
rd2 — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 8 bits, a whole number from 0 to 255.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: CPU RF.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

reg [7:0] rf [0:7]; — a row of mailboxes (an array of registers). The first brackets are how wide each mailbox is. The second brackets are how many mailboxes.

integer i; initial for(i=0;i<8;i=i+1) rf[i]=0; — a loop counter used at time 0 to clear memory. It is not a chip pin.

assign rd1 = rf[ra1]; assign rd2=rf[ra2]. The left side is not a notebook. It is recomputed whenever the right side changes.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

### Solution code

```verilog
module dut (input clk, input we, input [2:0] wa, input [2:0] ra1, input [2:0] ra2,
   input [7:0] wd, output [7:0] rd1, output [7:0] rd2);
  reg [7:0] rf [0:7];
  integer i; initial for(i=0;i<8;i=i+1) rf[i]=0;
  assign rd1=rf[ra1]; assign rd2=rf[ra2];
  always @(posedge clk) if (we) rf[wa]<=wd;
endmodule
```
## P029 — Combo ROM boot vectors (IMEM)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Combo ROM boot vectors (IMEM)”.

The job, in one sentence: constant mux — Pico HELLO cousin

Why this exists in a chip: initial/case ROM. Synth to mux/const. Not a flash.

When the output may change: No clock. CPU PC flop selects the row.

The mistake people make: X addr → X fetch → CPU death. Wrong endian of 16-bit ISA.

### The math

The law you must make true (engineers call it REL): constant mux — Pico HELLO cousin

Time model: there is no memory. The outputs are a plain function of the inputs right now. Change an input and the output follows in the same moment. Write y = f(inputs). There is no q[n+1].

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Compare model: (a == b) is 1 when every bit matches, else 0. (a > b) is ordinary number order on the unsigned value of the bits.

### Inputs

The header says: addr[2:0].
addr — an address, the mailbox number. It is 3 bits, a whole number from 0 to 7.

### Outputs

The header says: data[15:0].
data — the data coming in, the value you might store or compute on. It is 16 bits, a whole number from 0 to 65535.

### How to solve it

Keep the module name that is already in the stub.

This one does not remember. Use assign, so the output is tied to the inputs like a light tied to switches. Do not build a flip-flop.

Make this true for every input, not just the three sample rows: constant mux — Pico HELLO cousin.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

assign data = (addr==0)?16'h7148:(addr==1)?16'hD100:(addr==2)?16'h7145:(addr==3)?16'hD100:16'h0000. The left side is not a notebook. It is recomputed whenever the right side changes. cond ? yes : no is a tiny if. == is “are these numbers equal?” and the result is 1 or 0.

### Solution code

```verilog
module dut (input [2:0] addr, output [15:0] data);
  assign data = (addr==0)?16'h7148:(addr==1)?16'hD100:(addr==2)?16'h7145:(addr==3)?16'hD100:16'h0000;
endmodule
```
## P030 — Mealy 101 detector

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Mealy 101 detector”.

The job, in one sentence: hit same cycle as last 1

Why this exists in a chip: Protocol matcher. Mealy = faster, glitchier.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone. hit is combo of state+din — do not clock with hit.

The mistake people make: Missing default. Overlap 10101. Registering din turns it Moore (late).

### The math

The law you must make true (engineers call it REL): hit same cycle as last 1

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

State-machine model: state[n+1] = δ(state[n], inputs). Moore: the output depends only on the square you are standing on. Mealy: the input can turn the lamp on in the same tick, output = λ(state, inputs).

Compare model: (a == b) is 1 when every bit matches, else 0. (a > b) is ordinary number order on the unsigned value of the bits.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

The header says: clk,rst,din.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
din — the data coming in, the value you might store or compute on. It is one bit, so it is only 0 or 1.

### Outputs

The header says: hit.
hit — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: hit same cycle as last 1.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

localparam S0=0; — a named constant, like writing “S0 means 0” on the board so the states have names.

localparam S1=1; — a named constant, like writing “S0 means 0” on the board so the states have names.

localparam S2=2; — a named constant, like writing “S0 means 0” on the board so the states have names.

reg [1:0] st,nx; — storage. A reg keeps its value until a later line writes it.

assign hit = (st==S2) && din. The left side is not a notebook. It is recomputed whenever the right side changes. && is AND of true/false conditions. == is “are these numbers equal?” and the result is 1 or 0.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

always @(*) — recompute whenever any input you read changes. Use = here, not <=. This is still combinational: no memory.

nx = st. A single = updates immediately, which is what you want in combinational always @(*) and not for clocked state.

case(st) — pick one branch by the value in the parentheses. Like a menu.

S0: nx = din?S1:S0. A single = updates immediately, which is what you want in combinational always @(*) and not for clocked state. cond ? yes : no is a tiny if.

S1: nx = din?S1:S2. A single = updates immediately, which is what you want in combinational always @(*) and not for clocked state. cond ? yes : no is a tiny if.

S2: nx = din?S1:S0. A single = updates immediately, which is what you want in combinational always @(*) and not for clocked state. cond ? yes : no is a tiny if.

default: nx=S0; — the branch for a value you did not list, so an illegal state cannot get stuck.

### Solution code

```verilog
module dut (input clk, input rst, input din, output hit);
  localparam S0=0;
  localparam S1=1;
  localparam S2=2;
  reg [1:0] st,nx;
  assign hit = (st==S2) && din;
  always @(posedge clk) if (rst) st<=S0; else st<=nx;
  always @(*) begin
    nx=st;
    case(st)
      S0: nx=din?S1:S0;
      S1: nx=din?S1:S2;
      S2: nx=din?S1:S0;
      default: nx=S0;
    endcase
  end
endmodule
```
## P031 — Moore 110 detector

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Moore 110 detector”.

The job, in one sentence: hit is a state (late 1 cycle)

Why this exists in a chip: Safer outputs (registered). UART busy is Moore-like.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone.

The mistake people make: TB expecting Mealy timing. Unreachable S3 if reset skips.

### The math

The law you must make true (engineers call it REL): hit is a state (late 1 cycle)

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

State-machine model: state[n+1] = δ(state[n], inputs). Moore: the output depends only on the square you are standing on. Mealy: the input can turn the lamp on in the same tick, output = λ(state, inputs).

Compare model: (a == b) is 1 when every bit matches, else 0. (a > b) is ordinary number order on the unsigned value of the bits.

### Inputs

The header says: clk,rst,din.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
din — the data coming in, the value you might store or compute on. It is one bit, so it is only 0 or 1.

### Outputs

The header says: hit.
hit — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: hit is a state (late 1 cycle).

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

localparam S0=0; — a named constant, like writing “S0 means 0” on the board so the states have names.

localparam S1=1; — a named constant, like writing “S0 means 0” on the board so the states have names.

localparam S2=2; — a named constant, like writing “S0 means 0” on the board so the states have names.

localparam S3=3; — a named constant, like writing “S0 means 0” on the board so the states have names.

reg [1:0] st; — storage. A reg keeps its value until a later line writes it.

assign hit = (st==S3). The left side is not a notebook. It is recomputed whenever the right side changes. == is “are these numbers equal?” and the result is 1 or 0.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) st <= S0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else — the leftover case, when every if above was no.

S0: st <= din?S1:S0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. cond ? yes : no is a tiny if.

S1: st <= din?S2:S0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. cond ? yes : no is a tiny if.

S2: st <= din?S2:S3. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. cond ? yes : no is a tiny if.

S3: st <= din?S1:S0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. cond ? yes : no is a tiny if.

default: st<=S0; — the branch for a value you did not list, so an illegal state cannot get stuck.

### Solution code

```verilog
module dut (input clk, input rst, input din, output hit);
  localparam S0=0;
  localparam S1=1;
  localparam S2=2;
  localparam S3=3;
  reg [1:0] st;
  assign hit=(st==S3);
  always @(posedge clk) begin
    if (rst) st<=S0;
    else case(st)
      S0: st<=din?S1:S0;
      S1: st<=din?S2:S0;
      S2: st<=din?S2:S3;
      S3: st<=din?S1:S0;
      default: st<=S0;
    endcase
  end
endmodule
```
## P032 — valid/ready skid (1-deep)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “valid/ready skid (1-deep)”.

The job, in one sentence: store if valid&&ready

Why this exists in a chip: AXI-stream baby. NVIDIA/Google on-chip links are this × thousands.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone.

The mistake people make: valid pulse when !ready_i lost. Both sides 1 required. Double-fire if ready_o stays 1.

### The math

The law you must make true (engineers call it REL): store if valid&&ready

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

The header says: clk,rst,valid_i,data_i,ready_o.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
valid_i — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.
data_i — an input. The tester changes it. You only read it. It is 8 bits, a whole number from 0 to 255.
ready_o — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.

### Outputs

The header says: ready_i,valid_o,data_o.
ready_i — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.
valid_o — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.
data_o — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 8 bits, a whole number from 0 to 255.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: store if valid&&ready.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

reg full; reg [7:0] q; — storage. A reg keeps its value until a later line writes it.

assign ready_i = ~full; assign valid_o=full; assign data_o=q. The left side is not a notebook. It is recomputed whenever the right side changes. ~ flips every bit.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) full <= 0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else — the leftover case, when every if above was no.

if (valid_i && ready_i) begin q <= data_i; full<=1; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

if (valid_o && ready_o) full <= 0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

### Solution code

```verilog
module dut (input clk, input rst, input valid_i, input [7:0] data_i, input ready_o,
   output ready_i, output valid_o, output [7:0] data_o);
  reg full; reg [7:0] q;
  assign ready_i=~full; assign valid_o=full; assign data_o=q;
  always @(posedge clk) begin
    if (rst) full<=0;
    else begin
      if (valid_i && ready_i) begin q<=data_i; full<=1; end
      if (valid_o && ready_o) full<=0;
    end
  end
endmodule
```
## P033 — Round-robin arbiter 2 masters

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Round-robin arbiter 2 masters”.

The job, in one sentence: fair grant

Why this exists in a chip: Bus fabric. Grants combo here — silicon often registers them.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone. g* are combo of r* and last — glitchy.

The mistake people make: Starve if formula prefers last wrong. Grant as clock = death.

### The math

The law you must make true (engineers call it REL): fair grant

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Compare model: (a == b) is 1 when every bit matches, else 0. (a > b) is ordinary number order on the unsigned value of the bits.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

The header says: clk,rst,r0,r1.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
r0 — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.
r1 — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.

### Outputs

The header says: g0,g1.
g0 — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.
g1 — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: fair grant.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

reg last; — storage. A reg keeps its value until a later line writes it.

assign g0 = r0 && (!r1 || last==1'b1). The left side is not a notebook. It is recomputed whenever the right side changes. && is AND of true/false conditions. || is OR of true/false conditions. == is “are these numbers equal?” and the result is 1 or 0.

assign g1 = r1 && (!r0 || last==1'b0). The left side is not a notebook. It is recomputed whenever the right side changes. && is AND of true/false conditions. || is OR of true/false conditions. == is “are these numbers equal?” and the result is 1 or 0.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

### Solution code

```verilog
module dut (input clk, input rst, input r0, input r1, output g0, output g1);
  reg last;
  assign g0 = r0 && (!r1 || last==1'b1);
  assign g1 = r1 && (!r0 || last==1'b0);
  always @(posedge clk) if (rst) last<=0; else if (g0) last<=0; else if (g1) last<=1;
endmodule
```
## P034 — AXI-Lite AW handshake sketch

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “AXI-Lite AW handshake sketch”.

The job, in one sentence: capture when valid&&ready

Why this exists in a chip: Industry SoC (NVIDIA CPU complex, Google I/O tiles). Hold valid until ready.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone.

The mistake people make: 1-cycle valid while ready=0 → lost. Deadlock if ready never 1. Not Wafer (protocol).

### The math

The law you must make true (engineers call it REL): capture when valid&&ready

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

The header says: clk,rst,awvalid,awaddr.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
awvalid — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.
awaddr — an address, the mailbox number. It is 8 bits, a whole number from 0 to 255.

### Outputs

The header says: awready,latched.
awready — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.
latched — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 8 bits, a whole number from 0 to 255.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: capture when valid&&ready.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

reg busy; — storage. A reg keeps its value until a later line writes it.

assign awready = ~busy. The left side is not a notebook. It is recomputed whenever the right side changes. ~ flips every bit.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) begin busy <= 0; latched<=0; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else if (awvalid && awready) begin latched <= awaddr; busy<=1; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else busy <= 0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

### Solution code

```verilog
module dut (input clk, input rst, input awvalid, input [7:0] awaddr, output awready, output reg [7:0] latched);
  reg busy;
  assign awready = ~busy;
  always @(posedge clk) begin
    if (rst) begin busy<=0; latched<=0; end
    else if (awvalid && awready) begin latched<=awaddr; busy<=1; end
    else busy<=0;
  end
endmodule
```
## P035 — SPI master 8-bit (mode-0-ish)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “SPI master 8-bit (mode-0-ish)”.

The job, in one sentence: 8 sclk toggles

Why this exists in a chip: Flash/sensor. TinyTapeout SPI OLED cousins.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone. sclk is data toggling at clk/2 — declare generated clock if it clocks a slave on-chip.

The mistake people make: Wrong CPOL/CPHA. go while busy. Sample miso on the wrong half.

### The math

The law you must make true (engineers call it REL): 8 sclk toggles

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

Compare model: (a == b) is 1 when every bit matches, else 0. (a > b) is ordinary number order on the unsigned value of the bits.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

The header says: clk,rst,go,dout,miso.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
go — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.
dout — a data input. It is 8 bits, a whole number from 0 to 255.
miso — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.

### Outputs

The header says: sclk,mosi,done,din.
sclk — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.
mosi — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.
done — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.
din — the data coming in, the value you might store or compute on. It is 8 bits, a whole number from 0 to 255.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: 8 sclk toggles.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

reg [3:0] n; reg [7:0] sh; reg busy; — storage. A reg keeps its value until a later line writes it.

assign mosi = sh[7]; assign done=~busy. The left side is not a notebook. It is recomputed whenever the right side changes. ~ flips every bit.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) begin busy <= 0; n<=0; sclk<=0; sh<=0; din<=0; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else if (!busy) begin sclk <= 0; if (go) begin sh<=dout; busy<=1; n<=0; end end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else — the leftover case, when every if above was no.

sclk <= ~sclk. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. ~ flips every bit.

if (sclk==1) begin — a question. Only the matching branch runs.

sh <= {sh[6:0],miso}; n<=n+1'b1. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. + is binary addition. { } glues bits into one bundle; the left name is the high bits.

if (n==4'd7) begin busy <= 0; din<={sh[6:0],miso}; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. { } glues bits into one bundle; the left name is the high bits.

### Solution code

```verilog
module dut (input clk, input rst, input go, input [7:0] dout, input miso,
   output reg sclk, output mosi, output done, output reg [7:0] din);
  reg [3:0] n; reg [7:0] sh; reg busy;
  assign mosi=sh[7]; assign done=~busy;
  always @(posedge clk) begin
    if (rst) begin busy<=0; n<=0; sclk<=0; sh<=0; din<=0; end
    else if (!busy) begin sclk<=0; if (go) begin sh<=dout; busy<=1; n<=0; end end
    else begin
      sclk<=~sclk;
      if (sclk==1) begin
        sh<={sh[6:0],miso}; n<=n+1'b1;
        if (n==4'd7) begin busy<=0; din<={sh[6:0],miso}; end
      end
    end
  end
endmodule
```
## P036 — CRC-8 poly 0x07 byte

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “CRC-8 poly 0x07 byte”.

The job, in one sentence: LFSR over a byte

Why this exists in a chip: Link checksum. Ethernet/SMBus cousin. `for` unrolls in synth.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone.

The mistake people make: Wrong init (0 vs 0xFF). Bit reverse. Comparing to a different standard.

### The math

The law you must make true (engineers call it REL): LFSR over a byte

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

Shift model: moving bits left by k places multiplies by 2^k (new bits on the right are 0). Moving right by k divides by 2^k, throwing away the low bits.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

The header says: clk,rst,valid,data.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
valid — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.
data — the data coming in, the value you might store or compute on. It is 8 bits, a whole number from 0 to 255.

### Outputs

The header says: crc.
crc — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 8 bits, a whole number from 0 to 255.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: LFSR over a byte.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

integer k; — a loop counter used at time 0 to clear memory. It is not a chip pin.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) crc <= 8'd0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else if (valid) begin — the next question, asked only if the earlier ifs were no.

crc = crc ^ data. A single = updates immediately, which is what you want in combinational always @(*) and not for clocked state. ^ means XOR: 1 when the bits are different.

for (k = 0; k < 8; k = k + 1) — a loop that walks every mailbox once.

crc = crc[7] ? ((crc << 1) ^ 8'h07) : (crc << 1). A single = updates immediately, which is what you want in combinational always @(*) and not for clocked state. ^ means XOR: 1 when the bits are different. cond ? yes : no is a tiny if. << shifts left (multiply by 2 per place).

### Solution code

```verilog
module dut (input clk, input rst, input valid, input [7:0] data, output reg [7:0] crc);
  integer k;
  always @(posedge clk) begin
    if (rst) crc <= 8'd0;
    else if (valid) begin
      crc = crc ^ data;
      for (k = 0; k < 8; k = k + 1)
        crc = crc[7] ? ((crc << 1) ^ 8'h07) : (crc << 1);
    end
  end
endmodule
```
## P037 — Stack LIFO 8×8

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Stack LIFO 8×8”.

The job, in one sentence: TOS mem[sp-1]

Why this exists in a chip: CPU stack / undo buffer.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone.

The mistake people make: pop empty. push full. rdata combo of sp — after push need NBA.

### The math

The law you must make true (engineers call it REL): TOS mem[sp-1]

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

Subtract model: d = (a − b) mod 2^W. If b is bigger than a, the result wraps. That wrap is the same pattern as two’s-complement negative numbers.

Memory model: M[address] is a stored word. Write: if write-enable is 1 then M[addr] := data. Read: data_out = M[addr].

Compare model: (a == b) is 1 when every bit matches, else 0. (a > b) is ordinary number order on the unsigned value of the bits.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

The header says: clk,rst,push,pop,wdata.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
push — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.
pop — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.
wdata — the data coming in, the value you might store or compute on. It is 8 bits, a whole number from 0 to 255.

### Outputs

The header says: rdata,empty.
rdata — the result this block must show. It is 8 bits, a whole number from 0 to 255.
empty — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: TOS mem[sp-1].

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

reg [7:0] mem [0:7]; reg [3:0] sp; — a row of mailboxes (an array of registers). The first brackets are how wide each mailbox is. The second brackets are how many mailboxes.

assign empty = (sp==0); assign rdata=(sp==0)?8'd0:mem[sp-1]. The left side is not a notebook. It is recomputed whenever the right side changes. − is subtraction. cond ? yes : no is a tiny if. == is “are these numbers equal?” and the result is 1 or 0.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) sp <= 0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else if (push && sp!=8) begin mem[sp] <= wdata; sp<=sp+1'b1; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. + is binary addition.

else if (pop && sp!=0) sp <= sp-1'b1. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. − is subtraction.

### Solution code

```verilog
module dut (input clk, input rst, input push, input pop, input [7:0] wdata, output [7:0] rdata, output empty);
  reg [7:0] mem [0:7]; reg [3:0] sp;
  assign empty=(sp==0); assign rdata=(sp==0)?8'd0:mem[sp-1];
  always @(posedge clk) begin
    if (rst) sp<=0;
    else if (push && sp!=8) begin mem[sp]<=wdata; sp<=sp+1'b1; end
    else if (pop && sp!=0) sp<=sp-1'b1;
  end
endmodule
```
## P038 — Traffic-light FSM (timer)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Traffic-light FSM (timer)”.

The job, in one sentence: R-G-Y timed

Why this exists in a chip: On-chip sequencer. Off-by-one timer.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone.

The mistake people make: Timer increments the cycle you switch → first state short. Outputs not one-hot if decode wrong.

### The math

The law you must make true (engineers call it REL): R-G-Y timed

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

State-machine model: state[n+1] = δ(state[n], inputs). Moore: the output depends only on the square you are standing on. Mealy: the input can turn the lamp on in the same tick, output = λ(state, inputs).

Compare model: (a == b) is 1 when every bit matches, else 0. (a > b) is ordinary number order on the unsigned value of the bits.

### Inputs

The header says: clk,rst.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.

### Outputs

The header says: r,y,g.
r — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.
y — the result this block must show. It is one bit, so it is only 0 or 1.
g — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: R-G-Y timed.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

localparam R=0; — a named constant, like writing “S0 means 0” on the board so the states have names.

localparam G=1; — a named constant, like writing “S0 means 0” on the board so the states have names.

localparam Y=2; — a named constant, like writing “S0 means 0” on the board so the states have names.

reg [1:0] st; reg [2:0] tmr; — storage. A reg keeps its value until a later line writes it.

assign r = (st==R); assign g=(st==G); assign y=(st==Y). The left side is not a notebook. It is recomputed whenever the right side changes. == is “are these numbers equal?” and the result is 1 or 0.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) begin st <= R; tmr<=0; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else if (tmr==3'd4) begin tmr <= 0; case(st) R:st<=G; G:st<=Y; default:st<=R; endcase end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else tmr <= tmr+1'b1. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. + is binary addition.

### Solution code

```verilog
module dut (input clk, input rst, output r, output y, output g);
  localparam R=0;
  localparam G=1;
  localparam Y=2;
  reg [1:0] st; reg [2:0] tmr;
  assign r=(st==R); assign g=(st==G); assign y=(st==Y);
  always @(posedge clk) begin
    if (rst) begin st<=R; tmr<=0; end
    else if (tmr==3'd4) begin tmr<=0; case(st) R:st<=G; G:st<=Y; default:st<=R; endcase end
    else tmr<=tmr+1'b1;
  end
endmodule
```
## P039 — 2FF synchronizer (CDC)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “2FF synchronizer (CDC)”.

The job, in one sentence: sync is async delayed 2 clocks

Why this exists in a chip: Every NVIDIA/Google chip has thousands. Single-bit only.

When the output may change: Output valid after **two** posedges. Never 2FF a bus bit-wise (use gray + P043).

The mistake people make: One FF only. Checking after one edge. Using async_in as a clock.

### The math

The law you must make true (engineers call it REL): sync is async delayed 2 clocks

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

### Inputs

The header says: clk,rst,async_in.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
async_in — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.

### Outputs

The header says: sync.
sync — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: sync is async delayed 2 clocks.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

reg ff0,ff1; assign sync=ff1; — storage. A reg keeps its value until a later line writes it.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

### Solution code

```verilog
module dut (input clk, input rst, input async_in, output sync);
  reg ff0,ff1; assign sync=ff1;
  always @(posedge clk) if (rst) begin ff0<=0; ff1<=0; end else begin ff0<=async_in; ff1<=ff0; end
endmodule
```
## P040 — Reset synchronizer (async assert, sync deassert)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Reset synchronizer (async assert, sync deassert)”.

The job, in one sentence: 2FF deassert

Why this exists in a chip: PDK-friendly reset. Async assert so power-on is defined.

When the output may change: Deassert takes 2 clocks. Logic using rst_n_sync the release cycle is still in reset.

The mistake people make: Releasing and launching data the same cycle. Treating as combo reset on FPGA incorrectly.

### The math

The law you must make true (engineers call it REL): 2FF deassert

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

### Inputs

The header says: clk,rst_n_async.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst_n_async — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.

### Outputs

The header says: rst_n_sync.
rst_n_sync — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: 2FF deassert.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

reg ff0,ff1; assign rst_n_sync=ff1; — storage. A reg keeps its value until a later line writes it.

always @(posedge clk or negedge rst_n_async)

if (!rst_n_async) begin ff0 <= 0; ff1<=0; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else begin ff0 <= 1'b1; ff1<=ff0; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

### Solution code

```verilog
module dut (input clk, input rst_n_async, output rst_n_sync);
  reg ff0,ff1; assign rst_n_sync=ff1;
  always @(posedge clk or negedge rst_n_async)
    if (!rst_n_async) begin ff0<=0; ff1<=0; end
    else begin ff0<=1'b1; ff1<=ff0; end
endmodule
```
## P041 — Illegal ICG (clk AND en) — hazard demo

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Illegal ICG (clk AND en) — hazard demo”.

The job, in one sentence: gclk=clk&en  **do not tape this out as a clock**

Why this exists in a chip: Exists to show WHY NVIDIA uses a latch-AND ICG cell from the PDK.

When the output may change: gclk is a glitchy AND, not a clock tree. Combo.

The mistake people make: If en falls while clk=1, runt pulse clocks flops extra. Hold/setup chaos. THIS IS THE BUG — replace with P008 clock enable or a real ICG .lib cell.

### The math

The law you must make true (engineers call it REL): gclk=clk&en  **do not tape this out as a clock**

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

The header says: clk,en.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
en — an enable. The clock still ticks. This bit says whether the stored value may change. It is one bit, so it is only 0 or 1.

### Outputs

The header says: gclk.
gclk — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: gclk=clk&en  **do not tape this out as a clock**.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

assign gclk = clk & en. The left side is not a notebook. It is recomputed whenever the right side changes. & means AND: 1 only when both sides are 1.

### Solution code

```verilog
module dut (input clk, input en, output gclk);
  assign gclk = clk & en;
endmodule
```
## P042 — Gray-code counter (CDC pointer)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Gray-code counter (CDC pointer)”.

The job, in one sentence: bin++ then bin2gray

Why this exists in a chip: Async FIFO pointers (P043). One-bit change per step.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone.

The mistake people make: Sending binary pointers across CDC (multi-bit skew). Off-by-one gray table.

### The math

The law you must make true (engineers call it REL): bin++ then bin2gray

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

Shift model: moving bits left by k places multiplies by 2^k (new bits on the right are 0). Moving right by k divides by 2^k, throwing away the low bits.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

The header says: clk,rst.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.

### Outputs

The header says: g[3:0].
g — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 4 bits, a whole number from 0 to 15.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: bin++ then bin2gray.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

reg [3:0] b; — storage. A reg keeps its value until a later line writes it.

assign g = b ^ (b>>1). The left side is not a notebook. It is recomputed whenever the right side changes. ^ means XOR: 1 when the bits are different. >> shifts right (divide by 2 per place).

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

### Solution code

```verilog
module dut (input clk, input rst, output [3:0] g);
  reg [3:0] b;
  assign g = b ^ (b>>1);
  always @(posedge clk) if (rst) b<=0; else b<=b+1'b1;
endmodule
```
## P043 — Async FIFO pointers (2-clk sketch, one clk in TB)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Async FIFO pointers (2-clk sketch, one clk in TB)”.

The job, in one sentence: gray ptr FIFO on ONE clock (structure for two)

Why this exists in a chip: Real async FIFO duplicates this with 2FF of gray wptr into read domain. TB uses one clk as a structural test.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone. Dual-clock version needs two create_clock and set_clock_groups -asynchronous.

The mistake people make: Using binary ptrs across domains. Full/empty calculated in the wrong domain.

### The math

The law you must make true (engineers call it REL): gray ptr FIFO on ONE clock (structure for two)

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

Subtract model: d = (a − b) mod 2^W. If b is bigger than a, the result wraps. That wrap is the same pattern as two’s-complement negative numbers.

Memory model: M[address] is a stored word. Write: if write-enable is 1 then M[addr] := data. Read: data_out = M[addr].

Compare model: (a == b) is 1 when every bit matches, else 0. (a > b) is ordinary number order on the unsigned value of the bits.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

The header says: clk,rst,wr,rd,wdata.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
wr — write enable. 1 means store the data. 0 means leave the mailbox alone. It is one bit, so it is only 0 or 1.
rd — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.
wdata — the data coming in, the value you might store or compute on. It is 8 bits, a whole number from 0 to 255.

### Outputs

The header says: rdata,empty,full.
rdata — the result this block must show. It is 8 bits, a whole number from 0 to 255.
empty — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.
full — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: gray ptr FIFO on ONE clock (structure for two).

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

reg [7:0] mem [0:7]; — a row of mailboxes (an array of registers). The first brackets are how wide each mailbox is. The second brackets are how many mailboxes.

reg [2:0] wptr,rptr; reg [3:0] cnt; — storage. A reg keeps its value until a later line writes it.

integer i; initial for(i=0;i<8;i=i+1) mem[i]=0; — a loop counter used at time 0 to clear memory. It is not a chip pin.

assign empty = (cnt==0); assign full=(cnt==8); assign rdata=mem[rptr]. The left side is not a notebook. It is recomputed whenever the right side changes. == is “are these numbers equal?” and the result is 1 or 0.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) begin wptr <= 0; rptr<=0; cnt<=0; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else — the leftover case, when every if above was no.

if (wr && !full) begin mem[wptr] <= wdata; wptr<=wptr+1'b1; cnt<=cnt+1'b1; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. + is binary addition.

if (rd && !empty) begin rptr <= rptr+1'b1; cnt<=cnt-1'b1; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. + is binary addition. − is subtraction.

### Solution code

```verilog
module dut (input clk, input rst, input wr, input rd, input [7:0] wdata, output [7:0] rdata, output empty, output full);
  reg [7:0] mem [0:7];
  reg [2:0] wptr,rptr; reg [3:0] cnt;
  integer i; initial for(i=0;i<8;i=i+1) mem[i]=0;
  assign empty=(cnt==0); assign full=(cnt==8); assign rdata=mem[rptr];
  always @(posedge clk) begin
    if (rst) begin wptr<=0; rptr<=0; cnt<=0; end
    else begin
      if (wr && !full) begin mem[wptr]<=wdata; wptr<=wptr+1'b1; cnt<=cnt+1'b1; end
      if (rd && !empty) begin rptr<=rptr+1'b1; cnt<=cnt-1'b1; end
    end
  end
endmodule
```
## P044 — Watchdog timer

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Watchdog timer”.

The job, in one sentence: counts down; kick reloads; bite if 0

Why this exists in a chip: SoC safety. NVIDIA GPU has many cousins (SM hang detect).

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone.

The mistake people make: kick never from firmware → false reset. Too short timeout at 50 MHz vs 1 GHz (reload value is in **cycles**, retune per node).

### The math

The law you must make true (engineers call it REL): counts down; kick reloads; bite if 0

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Subtract model: d = (a − b) mod 2^W. If b is bigger than a, the result wraps. That wrap is the same pattern as two’s-complement negative numbers.

Compare model: (a == b) is 1 when every bit matches, else 0. (a > b) is ordinary number order on the unsigned value of the bits.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

The header says: clk,rst,kick.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
kick — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.

### Outputs

The header says: bite.
bite — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: counts down; kick reloads; bite if 0.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

reg [3:0] t; — storage. A reg keeps its value until a later line writes it.

assign bite = (t==0). The left side is not a notebook. It is recomputed whenever the right side changes. == is “are these numbers equal?” and the result is 1 or 0.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst || kick) t <= 4'hF. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else if (t!=0) t <= t-1'b1. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. − is subtraction.

### Solution code

```verilog
module dut (input clk, input rst, input kick, output bite);
  reg [3:0] t;
  assign bite = (t==0);
  always @(posedge clk) begin
    if (rst || kick) t<=4'hF;
    else if (t!=0) t<=t-1'b1;
  end
endmodule
```
## P045 — Prescaler 8-bit (1 Hz from fast clk — small DIV)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Prescaler 8-bit (1 Hz from fast clk — small DIV)”.

The job, in one sentence: tick every 16 clocks (toy)

Why this exists in a chip: Board LED blink from 50 MHz would need 26-bit; we toy DIV=16.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone.

The mistake people make: Real 1 Hz at 50 MHz is 50e6 — 26-bit counter; this is the pattern. Overflow if you use 8-bit for 50e6.

### The math

The law you must make true (engineers call it REL): tick every 16 clocks (toy)

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

Compare model: (a == b) is 1 when every bit matches, else 0. (a > b) is ordinary number order on the unsigned value of the bits.

### Inputs

The header says: clk,rst.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.

### Outputs

The header says: tick.
tick — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: tick every 16 clocks (toy).

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

reg [3:0] c; — storage. A reg keeps its value until a later line writes it.

assign tick = (c==4'hF). The left side is not a notebook. It is recomputed whenever the right side changes. == is “are these numbers equal?” and the result is 1 or 0.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

### Solution code

```verilog
module dut (input clk, input rst, output tick);
  reg [3:0] c;
  assign tick=(c==4'hF);
  always @(posedge clk) if (rst) c<=0; else c<=c+1'b1;
endmodule
```
## P046 — MMIO UART kick (CPU store → start pulse)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “MMIO UART kick (CPU store → start pulse)”.

The job, in one sentence: we pulses start 1 cycle

Why this exists in a chip: Glue PicoSoC OUT/UART to P021.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone. start is a pulse — UART must capture it that edge.

The mistake people make: UART misses start if it looks the cycle after. Double-store.

### The math

The law you must make true (engineers call it REL): we pulses start 1 cycle

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

### Inputs

The header says: clk,rst,we,wdata.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
we — write enable. 1 means store the data. 0 means leave the mailbox alone. It is one bit, so it is only 0 or 1.
wdata — the data coming in, the value you might store or compute on. It is 8 bits, a whole number from 0 to 255.

### Outputs

The header says: start,data.
start — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.
data — the data coming in, the value you might store or compute on. It is 8 bits, a whole number from 0 to 255.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: we pulses start 1 cycle.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) begin start <= 0; data<=0; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else begin start <= we; if (we) data<=wdata; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

### Solution code

```verilog
module dut (input clk, input rst, input we, input [7:0] wdata, output reg start, output reg [7:0] data);
  always @(posedge clk) begin
    if (rst) begin start<=0; data<=0; end
    else begin start<=we; if (we) data<=wdata; end
  end
endmodule
```
## P047 — LFSR-8 (PRNG / BIST)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “LFSR-8 (PRNG / BIST)”.

The job, in one sentence: x^8+x^6+x^5+x^4+1 taps toy

Why this exists in a chip: DFT / dither. Don't use as crypto.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone.

The mistake people make: All-zero lock if reset to 0 (we reset to 1). Wrong taps → short period.

### The math

The law you must make true (engineers call it REL): x^8+x^6+x^5+x^4+1 taps toy

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

The header says: clk,rst,en.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
en — an enable. The clock still ticks. This bit says whether the stored value may change. It is one bit, so it is only 0 or 1.

### Outputs

The header says: q.
q — the result this block must show. It is 8 bits, a whole number from 0 to 255.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: x^8+x^6+x^5+x^4+1 taps toy.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

wire fb = q[7]^q[5]^q[4]^q[3]; — a wire name for a value that is computed, not stored.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) q <= 8'h1. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else if (en) q <= {q[6:0],fb}. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. { } glues bits into one bundle; the left name is the high bits.

### Solution code

```verilog
module dut (input clk, input rst, input en, output reg [7:0] q);
  wire fb = q[7]^q[5]^q[4]^q[3];
  always @(posedge clk) begin
    if (rst) q<=8'h1;
    else if (en) q<={q[6:0],fb};
  end
endmodule
```
## P048 — PC + increment / load (CPU fetch)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “PC + increment / load (CPU fetch)”.

The job, in one sentence: rst 0; load? tgt : pc+1

Why this exists in a chip: Fetch datapath. Jump vs +1 last-NBA-wins bug.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone.

The mistake people make: if(load) pc<=tgt; pc<=pc+1 both → never jumps. X pc fetches garbage ROM.

### The math

The law you must make true (engineers call it REL): rst 0; load? tgt : pc+1

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

### Inputs

The header says: clk,rst,load,tgt.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
load — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.
tgt — an input. The tester changes it. You only read it. It is 4 bits, a whole number from 0 to 15.

### Outputs

The header says: pc.
pc — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 4 bits, a whole number from 0 to 15.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: rst 0; load? tgt : pc+1.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) pc <= 0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else if (load) pc <= tgt. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else pc <= pc+1'b1. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. + is binary addition.

### Solution code

```verilog
module dut (input clk, input rst, input load, input [3:0] tgt, output reg [3:0] pc);
  always @(posedge clk) begin
    if (rst) pc<=0;
    else if (load) pc<=tgt;
    else pc<=pc+1'b1;
  end
endmodule
```
## P049 — Pico-like instruction decode

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Pico-like instruction decode”.

The job, in one sentence: bitfields

Why this exists in a chip: Must match boot ROM packing. Wafer PicoSoC slices.

When the output may change: Combo decode. PC flop is elsewhere (P048).

The mistake people make: Wrong slice on LDI imm. No clock — bugs are silent wrong ops.

### The math

The law you must make true (engineers call it REL): bitfields

Time model: there is no memory. The outputs are a plain function of the inputs right now. Change an input and the output follows in the same moment. Write y = f(inputs). There is no q[n+1].

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

### Inputs

The header says: ir[15:0].
ir — an input. The tester changes it. You only read it. It is 16 bits, a whole number from 0 to 65535.

### Outputs

The header says: op,rd,rs,rt,imm.
op — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 4 bits, a whole number from 0 to 15.
rd — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 4 bits, a whole number from 0 to 15.
rs — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 4 bits, a whole number from 0 to 15.
rt — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 4 bits, a whole number from 0 to 15.
imm — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 8 bits, a whole number from 0 to 255.

### How to solve it

Keep the module name that is already in the stub.

This one does not remember. Use assign, so the output is tied to the inputs like a light tied to switches. Do not build a flip-flop.

Make this true for every input, not just the three sample rows: bitfields.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

assign op = ir[15:12]; assign rd=ir[11:8]; assign rs=ir[7:4]; assign rt=ir[3:0]; assign imm=ir[7:0]. The left side is not a notebook. It is recomputed whenever the right side changes.

### Solution code

```verilog
module dut (input [15:0] ir, output [3:0] op, output [3:0] rd, output [3:0] rs, output [3:0] rt, output [7:0] imm);
  assign op=ir[15:12]; assign rd=ir[11:8]; assign rs=ir[7:4]; assign rt=ir[3:0]; assign imm=ir[7:0];
endmodule
```
## P050 — ALU + writeback flop

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “ALU + writeback flop”.

The job, in one sentence: execute then optional capture

Why this exists in a chip: Execute pipestage. Combo ALU + WB flop — first pipeline.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone. y is registered; combinational ALU inside.

The mistake people make: we=0 still expecting y to move. op default.

### The math

The law you must make true (engineers call it REL): execute then optional capture

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

Subtract model: d = (a − b) mod 2^W. If b is bigger than a, the result wraps. That wrap is the same pattern as two’s-complement negative numbers.

Compare model: (a == b) is 1 when every bit matches, else 0. (a > b) is ordinary number order on the unsigned value of the bits.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

The header says: clk,rst,we,op,a,b.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
we — write enable. 1 means store the data. 0 means leave the mailbox alone. It is one bit, so it is only 0 or 1.
op — an input. The tester changes it. You only read it. It is 2 bits, a whole number from 0 to 3.
a — an input. The tester changes it. You only read it. It is 8 bits, a whole number from 0 to 255.
b — an input. The tester changes it. You only read it. It is 8 bits, a whole number from 0 to 255.

### Outputs

The header says: y.
y — the result this block must show. It is 8 bits, a whole number from 0 to 255.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: execute then optional capture.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

wire [7:0] r = (op==0)?(a+b):(op==1)?(a-b):(op==2)?(a&b):(a|b); — a wire name for a value that is computed, not stored.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

### Solution code

```verilog
module dut (input clk, input rst, input we, input [1:0] op, input [7:0] a, input [7:0] b, output reg [7:0] y);
  wire [7:0] r = (op==0)?(a+b):(op==1)?(a-b):(op==2)?(a&b):(a|b);
  always @(posedge clk) if (rst) y<=0; else if (we) y<=r;
endmodule
```
## P051 — Tiny 3-instruction CPU (LDI/ADD/OUT)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Tiny 3-instruction CPU (LDI/ADD/OUT)”.

The job, in one sentence: ROM: LDI 5; ADD; OUT → gpio=10

Why this exists in a chip: Minimal tape-outable core. Same idea as Wafer PicoSoC HELLO, smaller ROM.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone. one instr/cycle. imem combo from pc.

The mistake people make: HALT not stopping. Decode vs ROM packing. gpio check too early (need 3+ clocks).

### The math

The law you must make true (engineers call it REL): ROM: LDI 5; ADD; OUT → gpio=10

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

Memory model: M[address] is a stored word. Write: if write-enable is 1 then M[addr] := data. Read: data_out = M[addr].

### Inputs

The header says: clk,rst.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.

### Outputs

The header says: gpio,pc.
gpio — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 8 bits, a whole number from 0 to 255.
pc — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 2 bits, a whole number from 0 to 3.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: ROM: LDI 5; ADD; OUT → gpio=10.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

reg [1:0] pc_r; reg [7:0] r0; assign pc=pc_r; — storage. A reg keeps its value until a later line writes it.

reg [15:0] rom [0:3]; — a row of mailboxes (an array of registers). The first brackets are how wide each mailbox is. The second brackets are how many mailboxes.

initial — this runs once at the start of simulation to fill memory with 0. A real chip does not run “initial”. Reset or a ROM case is what silicon actually uses.

wire [3:0] op=rom[pc_r][15:12]; wire [7:0] imm=rom[pc_r][7:0]; — a wire name for a value that is computed, not stored.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) begin pc_r <= 0; r0<=0; gpio<=0; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else — the leftover case, when every if above was no.

4'h7: begin r0 <= imm; pc_r<=pc_r+1'b1; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. + is binary addition.

4'h0: begin r0 <= r0+r0; pc_r<=pc_r+1'b1; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. + is binary addition.

4'hC: begin gpio <= r0; pc_r<=pc_r+1'b1; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. + is binary addition.

default: pc_r<=pc_r; — the branch for a value you did not list, so an illegal state cannot get stuck.

### Solution code

```verilog
module dut (input clk, input rst, output reg [7:0] gpio, output [1:0] pc);
  reg [1:0] pc_r; reg [7:0] r0; assign pc=pc_r;
  reg [15:0] rom [0:3];
  initial begin rom[0]=16'h7005; rom[1]=16'h0000; rom[2]=16'hC000; rom[3]=16'hF000; end
  wire [3:0] op=rom[pc_r][15:12]; wire [7:0] imm=rom[pc_r][7:0];
  always @(posedge clk) begin
    if (rst) begin pc_r<=0; r0<=0; gpio<=0; end
    else case(op)
      4'h7: begin r0<=imm; pc_r<=pc_r+1'b1; end
      4'h0: begin r0<=r0+r0; pc_r<=pc_r+1'b1; end
      4'hC: begin gpio<=r0; pc_r<=pc_r+1'b1; end
      default: pc_r<=pc_r;
    endcase
  end
endmodule
```
## P052 — SoC stub HELLO-A + GPIO 0xA5

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “SoC stub HELLO-A + GPIO 0xA5”.

The job, in one sentence: ROM stepper: 'A' then gpio=A5

Why this exists in a chip: Wafer PicoSoC contract in 4 states. Bring-up signature.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone. uart_stb is 1-cycle — TB must catch the edge.

The mistake people make: Sampling uart only at the end. rst skipped. Matching Wafer printable filter.

### The math

The law you must make true (engineers call it REL): ROM stepper: 'A' then gpio=A5

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

### Inputs

The header says: clk,rst.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.

### Outputs

The header says: gpio,uart_char,uart_stb.
gpio — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 8 bits, a whole number from 0 to 255.
uart_char — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 8 bits, a whole number from 0 to 255.
uart_stb — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: ROM stepper: 'A' then gpio=A5.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

reg [1:0] pc; — storage. A reg keeps its value until a later line writes it.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) begin pc <= 0; gpio<=0; uart_char<=0; uart_stb<=0; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else — the leftover case, when every if above was no.

uart_stb <= 0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

case(pc) — pick one branch by the value in the parentheses. Like a menu.

2'd0: begin uart_char <= 8'h41; pc<=2'd1; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

2'd1: begin uart_stb <= 1; pc<=2'd2; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

2'd2: begin gpio <= 8'hA5; pc<=2'd3; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

default: pc<=pc; — the branch for a value you did not list, so an illegal state cannot get stuck.

### Solution code

```verilog
module dut (input clk, input rst, output reg [7:0] gpio, output reg [7:0] uart_char, output reg uart_stb);
  reg [1:0] pc;
  always @(posedge clk) begin
    if (rst) begin pc<=0; gpio<=0; uart_char<=0; uart_stb<=0; end
    else begin
      uart_stb<=0;
      case(pc)
        2'd0: begin uart_char<=8'h41; pc<=2'd1; end
        2'd1: begin uart_stb<=1; pc<=2'd2; end
        2'd2: begin gpio<=8'hA5; pc<=2'd3; end
        default: pc<=pc;
      endcase
    end
  end
endmodule
```
## P053 — RV32I ALU slice

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “RV32I ALU slice”.

The job, in one sentence: ADD/SUB/AND/OR/XOR/SLT

Why this exists in a chip: PicoRV32/Wally/NVIDIA RISC-V management CPU cousin. Combo.

When the output may change: No clock in the DUT. TB `#1` only spaces vectors. STA uses a virtual clock on ports. On 2 nm the same combo cloud may miss GHz — pipeline (see P-seq) rather than rewriting the Boolean.

The mistake people make: 32-bit TB driving only 8 bits (X in high). SLT unsigned vs signed (ISA).

### The math

The law you must make true (engineers call it REL): ADD/SUB/AND/OR/XOR/SLT

Time model: there is no memory. The outputs are a plain function of the inputs right now. Change an input and the output follows in the same moment. Write y = f(inputs). There is no q[n+1].

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

Subtract model: d = (a − b) mod 2^W. If b is bigger than a, the result wraps. That wrap is the same pattern as two’s-complement negative numbers.

Compare model: (a == b) is 1 when every bit matches, else 0. (a > b) is ordinary number order on the unsigned value of the bits.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

The header says: op,a,b [31:0].
op — an input. The tester changes it. You only read it. It is 3 bits, a whole number from 0 to 7.
a — an input. The tester changes it. You only read it. It is 32 bits, a whole number from 0 up to 2^32 − 1.
b — an input. The tester changes it. You only read it. It is 32 bits, a whole number from 0 up to 2^32 − 1.

### Outputs

The header says: y[31:0].
y — the result this block must show. It is 32 bits, a whole number from 0 up to 2^32 − 1.

### How to solve it

Keep the module name that is already in the stub.

This one does not remember. Use assign, so the output is tied to the inputs like a light tied to switches. Do not build a flip-flop.

Make this true for every input, not just the three sample rows: ADD/SUB/AND/OR/XOR/SLT.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

assign y = (op==0)?(a+b):(op==1)?(a-b):(op==2)?(a&b):(op==3)?(a|b):(op==4)?(a^b):(op==5)?{31'd0,a<b}:a. The left side is not a notebook. It is recomputed whenever the right side changes. & means AND: 1 only when both sides are 1. | means OR: 1 when either side is 1. ^ means XOR: 1 when the bits are different. + is binary addition. − is subtraction. cond ? yes : no is a tiny if. { } glues bits into one bundle; the left name is the high bits. == is “are these numbers equal?” and the result is 1 or 0.

### Solution code

```verilog
module dut (input [2:0] op, input [31:0] a, input [31:0] b, output [31:0] y);
  assign y = (op==0)?(a+b):(op==1)?(a-b):(op==2)?(a&b):(op==3)?(a|b):(op==4)?(a^b):(op==5)?{31'd0,a<b}:a;
endmodule
```
## P054 — 3-stage pipe (F/E/W toy)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “3-stage pipe (F/E/W toy)”.

The job, in one sentence: three flops: classic pipeline latency=3

Why this exists in a chip: Why NVIDIA tensor pipes have latency. Same Boolean, later Q.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone. dout is din delayed 3 posedges.

The mistake people make: Checking dout too early. Flush/reset not clearing all stages.

### The math

The law you must make true (engineers call it REL): three flops: classic pipeline latency=3

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

### Inputs

The header says: clk,rst,din.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
din — the data coming in, the value you might store or compute on. It is 8 bits, a whole number from 0 to 255.

### Outputs

The header says: dout.
dout — the result this block must show. It is 8 bits, a whole number from 0 to 255.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: three flops: classic pipeline latency=3.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

reg [7:0] s0,s1,s2; assign dout=s2; — storage. A reg keeps its value until a later line writes it.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) begin s0 <= 0;s1<=0;s2<=0; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else begin s0 <= din; s1<=s0; s2<=s1; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

### Solution code

```verilog
module dut (input clk, input rst, input [7:0] din, output [7:0] dout);
  reg [7:0] s0,s1,s2; assign dout=s2;
  always @(posedge clk) begin
    if (rst) begin s0<=0;s1<=0;s2<=0; end
    else begin s0<=din; s1<=s0; s2<=s1; end
  end
endmodule
```
## P055 — Direct-mapped cache tag (4 lines)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Direct-mapped cache tag (4 lines)”.

The job, in one sentence: hit if valid&&tag

Why this exists in a chip: CPU L1 cartoon. NVIDIA has huge caches; this is the hit equation.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone. hit combo from current addr and old tags until NBA.

The mistake people make: False hit if rst skipped. Write cycle hit=0 until NBA. Index collision evicts.

### The math

The law you must make true (engineers call it REL): hit if valid&&tag

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Memory model: M[address] is a stored word. Write: if write-enable is 1 then M[addr] := data. Read: data_out = M[addr].

Compare model: (a == b) is 1 when every bit matches, else 0. (a > b) is ordinary number order on the unsigned value of the bits.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

The header says: clk,rst,we,addr,wdata.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
we — write enable. 1 means store the data. 0 means leave the mailbox alone. It is one bit, so it is only 0 or 1.
addr — an address, the mailbox number. It is 8 bits, a whole number from 0 to 255.
wdata — the data coming in, the value you might store or compute on. It is 8 bits, a whole number from 0 to 255.

### Outputs

The header says: hit,rdata.
hit — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.
rdata — the result this block must show. It is 8 bits, a whole number from 0 to 255.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: hit if valid&&tag.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

reg [3:0] valid; reg [5:0] tag [0:3]; reg [7:0] data [0:3]; — a row of mailboxes (an array of registers). The first brackets are how wide each mailbox is. The second brackets are how many mailboxes.

wire [1:0] idx=addr[1:0]; wire [5:0] tg=addr[7:2]; — a wire name for a value that is computed, not stored.

assign hit = valid[idx] && (tag[idx]==tg); assign rdata=data[idx]. The left side is not a notebook. It is recomputed whenever the right side changes. && is AND of true/false conditions. == is “are these numbers equal?” and the result is 1 or 0.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) valid <= 0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else if (we) begin valid[idx] <= 1; tag[idx]<=tg; data[idx]<=wdata; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

### Solution code

```verilog
module dut (input clk, input rst, input we, input [7:0] addr, input [7:0] wdata, output hit, output [7:0] rdata);
  reg [3:0] valid; reg [5:0] tag [0:3]; reg [7:0] data [0:3];
  wire [1:0] idx=addr[1:0]; wire [5:0] tg=addr[7:2];
  assign hit=valid[idx] && (tag[idx]==tg); assign rdata=data[idx];
  always @(posedge clk) begin
    if (rst) valid<=0;
    else if (we) begin valid[idx]<=1; tag[idx]<=tg; data[idx]<=wdata; end
  end
endmodule
```
## P056 — Scoreboard 4 busy bits

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Scoreboard 4 busy bits”.

The job, in one sentence: issue/writeback

Why this exists in a chip: Out-of-order toy. NVIDIA scoreboards are this idea at warp scale.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone.

The mistake people make: set+clr same idx: last wins. Don't issue if busy[rd].

### The math

The law you must make true (engineers call it REL): issue/writeback

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

### Inputs

The header says: clk,rst,set,clr,idx.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
set — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.
clr — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.
idx — an input. The tester changes it. You only read it. It is 2 bits, a whole number from 0 to 3.

### Outputs

The header says: busy.
busy — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 4 bits, a whole number from 0 to 15.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: issue/writeback.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

reg [3:0] b; assign busy=b; — storage. A reg keeps its value until a later line writes it.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) b <= 0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else begin if (set) b[idx] <= 1; if (clr) b[idx]<=0; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

### Solution code

```verilog
module dut (input clk, input rst, input set, input clr, input [1:0] idx, output [3:0] busy);
  reg [3:0] b; assign busy=b;
  always @(posedge clk) begin
    if (rst) b<=0;
    else begin if (set) b[idx]<=1; if (clr) b[idx]<=0; end
  end
endmodule
```
## P057 — TPU PE MAC weight-stationary

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “TPU PE MAC weight-stationary”.

The job, in one sentence: load then MAC; a hops east

Why this exists in a chip: Google TPU MXU cell cartoon. tiny-tpu / L09.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone. load cycle skips MAC. Next: psum<=psum_in+a*wreg (1-cycle).

The mistake people make: MAC on load cycle. unsigned* on signed. psum 16-bit wrap. 2×2 needs psum chained (P059).

### The math

The law you must make true (engineers call it REL): load then MAC; a hops east

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

Multiply model: product = a × b. A multiply-accumulate (MAC) is the recurrence p[n+1] = p[n] + a[n] × w[n]. That one line is most of a neural-net chip.

### Inputs

The header says: clk,rst,load_w,w,a,psum_in.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
load_w — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.
w — an input. The tester changes it. You only read it. It is 8 bits, a whole number from 0 to 255.
a — an input. The tester changes it. You only read it. It is 8 bits, a whole number from 0 to 255.
psum_in — an input. The tester changes it. You only read it. It is 16 bits, a whole number from 0 to 65535.

### Outputs

The header says: psum_out,a_out.
psum_out — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 16 bits, a whole number from 0 to 65535.
a_out — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 8 bits, a whole number from 0 to 255.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: load then MAC; a hops east.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

reg signed [7:0] wreg; — storage. A reg keeps its value until a later line writes it.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) begin wreg <= 0; psum_out<=0; a_out<=0; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else if (load_w) wreg <= w. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else begin psum_out <= psum_in+(a*wreg); a_out<=a; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. + is binary addition. * is multiplication.

### Solution code

```verilog
module dut (input clk, input rst, input load_w, input signed [7:0] w, input signed [7:0] a,
   input signed [15:0] psum_in, output reg signed [15:0] psum_out, output reg signed [7:0] a_out);
  reg signed [7:0] wreg;
  always @(posedge clk) begin
    if (rst) begin wreg<=0; psum_out<=0; a_out<=0; end
    else if (load_w) wreg<=w;
    else begin psum_out<=psum_in+(a*wreg); a_out<=a; end
  end
endmodule
```
## P058 — ReLU INT16

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “ReLU INT16”.

The job, in one sentence: y=x<0?0:x

Why this exists in a chip: TPU activation. Combo.

When the output may change: No clock in the DUT. TB `#1` only spaces vectors. STA uses a virtual clock on ports. On 2 nm the same combo cloud may miss GHz — pipeline (see P-seq) rather than rewriting the Boolean.

The mistake people make: Unsigned compare never negative. Wafer: signed not in subset.

### The math

The law you must make true (engineers call it REL): y=x<0?0:x

Time model: there is no memory. The outputs are a plain function of the inputs right now. Change an input and the output follows in the same moment. Write y = f(inputs). There is no q[n+1].

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

### Inputs

The header says: x signed 16.
x — an input. The tester changes it. You only read it. It is 16 bits, a whole number from 0 to 65535.

### Outputs

The header says: y.
y — the result this block must show. It is 16 bits, a whole number from 0 to 65535.

### How to solve it

Keep the module name that is already in the stub.

This one does not remember. Use assign, so the output is tied to the inputs like a light tied to switches. Do not build a flip-flop.

Make this true for every input, not just the three sample rows: y=x<0?0:x.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

assign y = x[15] ? 16'd0 : x. The left side is not a notebook. It is recomputed whenever the right side changes. cond ? yes : no is a tiny if.

### Solution code

```verilog
module dut (input [15:0] x, output [15:0] y);
  // Two's-complement ReLU: MSB is the sign (same as `x < 0` when signed).
  assign y = x[15] ? 16'd0 : x;
endmodule
```
## P059 — 2×2 MAC array (teaching, not full systolic add)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “2×2 MAC array (teaching, not full systolic add)”.

The job, in one sentence: c_ij=a_i*w_ij after load

Why this exists in a chip: TinyTinyTPU cartoon. Full systolic must chain psum_in (P057).

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone. load then one compute.

The mistake people make: Expecting C=A×B with neighbor adds — not this wrapper. signed overflow.

### The math

The law you must make true (engineers call it REL): c_ij=a_i*w_ij after load

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Multiply model: product = a × b. A multiply-accumulate (MAC) is the recurrence p[n+1] = p[n] + a[n] × w[n]. That one line is most of a neural-net chip.

### Inputs

The header says: clk,rst,load,a0,a1,w00..w11.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
load — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.
a0 — an input. The tester changes it. You only read it. It is 8 bits, a whole number from 0 to 255.
a1 — an input. The tester changes it. You only read it. It is 8 bits, a whole number from 0 to 255.
w00 — an input. The tester changes it. You only read it. It is 8 bits, a whole number from 0 to 255.
w01 — an input. The tester changes it. You only read it. It is 8 bits, a whole number from 0 to 255.
w10 — an input. The tester changes it. You only read it. It is 8 bits, a whole number from 0 to 255.
w11 — an input. The tester changes it. You only read it. It is 8 bits, a whole number from 0 to 255.

### Outputs

The header says: c00..c11.
c00 — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 16 bits, a whole number from 0 to 65535.
c01 — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 16 bits, a whole number from 0 to 65535.
c10 — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 16 bits, a whole number from 0 to 65535.
c11 — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 16 bits, a whole number from 0 to 65535.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: c_ij=a_i*w_ij after load.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

reg signed [7:0] wr00,wr01,wr10,wr11; — storage. A reg keeps its value until a later line writes it.

reg signed [15:0] p00,p01,p10,p11; — storage. A reg keeps its value until a later line writes it.

assign c00 = p00; assign c01=p01; assign c10=p10; assign c11=p11. The left side is not a notebook. It is recomputed whenever the right side changes.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) begin wr00 <= 0;wr01<=0;wr10<=0;wr11<=0; p00<=0;p01<=0;p10<=0;p11<=0; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else if (load) begin wr00 <= w00; wr01<=w01; wr10<=w10; wr11<=w11; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else begin p00 <= a0*wr00; p01<=a0*wr01; p10<=a1*wr10; p11<=a1*wr11; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. * is multiplication.

### Solution code

```verilog
module dut (input clk, input rst, input load,
   input signed [7:0] a0, input signed [7:0] a1,
   input signed [7:0] w00, input signed [7:0] w01, input signed [7:0] w10, input signed [7:0] w11,
   output signed [15:0] c00, output signed [15:0] c01, output signed [15:0] c10, output signed [15:0] c11);
  reg signed [7:0] wr00,wr01,wr10,wr11;
  reg signed [15:0] p00,p01,p10,p11;
  assign c00=p00; assign c01=p01; assign c10=p10; assign c11=p11;
  always @(posedge clk) begin
    if (rst) begin wr00<=0;wr01<=0;wr10<=0;wr11<=0; p00<=0;p01<=0;p10<=0;p11<=0; end
    else if (load) begin wr00<=w00; wr01<=w01; wr10<=w10; wr11<=w11; end
    else begin p00<=a0*wr00; p01<=a0*wr01; p10<=a1*wr10; p11<=a1*wr11; end
  end
endmodule
```
## P060 — Quantize 16→8 sat+shift

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Quantize 16→8 sat+shift”.

The job, in one sentence: sat(x>>>4) to int8

Why this exists in a chip: TPU/NVIDIA tensor scale. Combo.

When the output may change: No clock in the DUT. TB `#1` only spaces vectors. STA uses a virtual clock on ports. On 2 nm the same combo cloud may miss GHz — pipeline (see P-seq) rather than rewriting the Boolean.

The mistake people make: >>> arithmetic vs >> logical. Sat bounds ±128/127.

### The math

The law you must make true (engineers call it REL): sat(x>>>4) to int8

Time model: there is no memory. The outputs are a plain function of the inputs right now. Change an input and the output follows in the same moment. Write y = f(inputs). There is no q[n+1].

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Subtract model: d = (a − b) mod 2^W. If b is bigger than a, the result wraps. That wrap is the same pattern as two’s-complement negative numbers.

Shift model: moving bits left by k places multiplies by 2^k (new bits on the right are 0). Moving right by k divides by 2^k, throwing away the low bits.

### Inputs

The header says: x[15:0].
x — an input. The tester changes it. You only read it. It is 16 bits, a whole number from 0 to 65535.

### Outputs

The header says: q[7:0].
q — the result this block must show. It is 8 bits, a whole number from 0 to 255.

### How to solve it

Keep the module name that is already in the stub.

This one does not remember. Use assign, so the output is tied to the inputs like a light tied to switches. Do not build a flip-flop.

Make this true for every input, not just the three sample rows: sat(x>>>4) to int8.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

wire signed [15:0] s = x >>> 4; — a wire name for a value that is computed, not stored.

assign q = (s>127)?8'sd127:(s<-128)?-8'sd128:s[7:0]. The left side is not a notebook. It is recomputed whenever the right side changes. − is subtraction. cond ? yes : no is a tiny if.

### Solution code

```verilog
module dut (input signed [15:0] x, output signed [7:0] q);
  wire signed [15:0] s = x >>> 4;
  assign q = (s>127)?8'sd127:(s<-128)?-8'sd128:s[7:0];
endmodule
```
## P061 — Accumulator MAC (inner product)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Accumulator MAC (inner product)”.

The job, in one sentence: p<=p+a*w

Why this exists in a chip: Dot-product leaf. Clear via rst (or add a clr pin in a real NPU).

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone.

The mistake people make: Never clear p between vectors. Width of p too small.

### The math

The law you must make true (engineers call it REL): p<=p+a*w

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

Multiply model: product = a × b. A multiply-accumulate (MAC) is the recurrence p[n+1] = p[n] + a[n] × w[n]. That one line is most of a neural-net chip.

### Inputs

The header says: clk,rst,a,w.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
a — an input. The tester changes it. You only read it. It is 8 bits, a whole number from 0 to 255.
w — an input. The tester changes it. You only read it. It is 8 bits, a whole number from 0 to 255.

### Outputs

The header says: p.
p — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 20 bits, a whole number from 0 up to 2^20 − 1.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: p<=p+a*w.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

### Solution code

```verilog
module dut (input clk, input rst, input signed [7:0] a, input signed [7:0] w, output reg signed [19:0] p);
  always @(posedge clk) if (rst) p<=0; else p<=p+(a*w);
endmodule
```
## P062 — Parity bit on a byte (link)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Parity bit on a byte (link)”.

The job, in one sentence: p=^d

Why this exists in a chip: Cheap ECC cousin. Memory parity (P063).

When the output may change: No clock in the DUT. TB `#1` only spaces vectors. STA uses a virtual clock on ports. On 2 nm the same combo cloud may miss GHz — pipeline (see P-seq) rather than rewriting the Boolean.

The mistake people make: Even vs odd. Forgetting p on the bus.

### The math

The law you must make true (engineers call it REL): p=^d

Time model: there is no memory. The outputs are a plain function of the inputs right now. Change an input and the output follows in the same moment. Write y = f(inputs). There is no q[n+1].

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

The header says: d[7:0].
d — the data coming in, the value you might store or compute on. It is 8 bits, a whole number from 0 to 255.

### Outputs

The header says: p.
p — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one does not remember. Use assign, so the output is tied to the inputs like a light tied to switches. Do not build a flip-flop.

Make this true for every input, not just the three sample rows: p=^d.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

assign p = ^d. The left side is not a notebook. It is recomputed whenever the right side changes. ^ means XOR: 1 when the bits are different.

### Solution code

```verilog
module dut (input [7:0] d, output p);
  assign p = ^d;
endmodule
```
## P063 — Memory with parity write

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Memory with parity write”.

The job, in one sentence: store parity; bad if mismatch

Why this exists in a chip: Soft-error detect. NVIDIA HBM has real ECC; this is 8+1.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone.

The mistake people make: TB not initializing parity. Checking bad in the write cycle.

### The math

The law you must make true (engineers call it REL): store parity; bad if mismatch

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

Memory model: M[address] is a stored word. Write: if write-enable is 1 then M[addr] := data. Read: data_out = M[addr].

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

The header says: clk,we,addr,wdata.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
we — write enable. 1 means store the data. 0 means leave the mailbox alone. It is one bit, so it is only 0 or 1.
addr — an address, the mailbox number. It is 4 bits, a whole number from 0 to 15.
wdata — the data coming in, the value you might store or compute on. It is 8 bits, a whole number from 0 to 255.

### Outputs

The header says: rdata,bad.
rdata — the result this block must show. It is 8 bits, a whole number from 0 to 255.
bad — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: store parity; bad if mismatch.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

reg [8:0] mem [0:15]; — a row of mailboxes (an array of registers). The first brackets are how wide each mailbox is. The second brackets are how many mailboxes.

integer i; initial for(i=0;i<16;i=i+1) mem[i]=0; — a loop counter used at time 0 to clear memory. It is not a chip pin.

assign rdata = mem[addr][7:0]. The left side is not a notebook. It is recomputed whenever the right side changes.

assign bad = mem[addr][8] != ^mem[addr][7:0]. The left side is not a notebook. It is recomputed whenever the right side changes. ^ means XOR: 1 when the bits are different.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

### Solution code

```verilog
module dut (input clk, input we, input [3:0] addr, input [7:0] wdata, output [7:0] rdata, output bad);
  reg [8:0] mem [0:15];
  integer i; initial for(i=0;i<16;i=i+1) mem[i]=0;
  assign rdata = mem[addr][7:0];
  assign bad = mem[addr][8] != ^mem[addr][7:0];
  always @(posedge clk) if (we) mem[addr] <= {^wdata, wdata};
endmodule
```
## P064 — Scan-flop sketch (mux D vs SI)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Scan-flop sketch (mux D vs SI)”.

The job, in one sentence: se selects scan in

Why this exists in a chip: DFT. NVIDIA production test. Mux-D scan.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone. se is a chip-wide mode; treat as false path from si in functional STA.

The mistake people make: se=1 in functional mode shifts secrets. Hold on scan chain (long). Don't forget se pin on TT (tie 0).

### The math

The law you must make true (engineers call it REL): se selects scan in

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

### Inputs

The header says: clk,rst,se,d,si.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
se — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.
d — the data coming in, the value you might store or compute on. It is one bit, so it is only 0 or 1.
si — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.

### Outputs

The header says: q.
q — the result this block must show. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: se selects scan in.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

### Solution code

```verilog
module dut (input clk, input rst, input se, input d, input si, output reg q);
  always @(posedge clk) if (rst) q<=0; else q<= se ? si : d;
endmodule
```
## P065 — Glitch-free clock mux (toggle FF style toy)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Glitch-free clock mux (toggle FF style toy)”.

The job, in one sentence: registered select — NOT a glitch-free ICG, but safer than combo mux of clocks

Why this exists in a chip: Never combo-mux two clocks. Register sel on clk (still not a production glitch-free mux).

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone.

The mistake people make: Muxing clk0/clk1 with combo sel = runt clocks. This project only registers sel as data.

### The math

The law you must make true (engineers call it REL): registered select — NOT a glitch-free ICG, but safer than combo mux of clocks

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

### Inputs

The header says: clk,rst,sel.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
sel — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.

### Outputs

The header says: q_sel.
q_sel — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: registered select — NOT a glitch-free ICG, but safer than combo mux of clocks.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

### Solution code

```verilog
module dut (input clk, input rst, input sel, output reg q_sel);
  always @(posedge clk) if (rst) q_sel<=0; else q_sel<=sel;
endmodule
```
## P066 — Bus timeout (we without ack)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Bus timeout (we without ack)”.

The job, in one sentence: if we stays 1 for 8 clocks

Why this exists in a chip: SoC hang detect. Cousin of P045.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone.

The mistake people make: False timeout if we is level-held by spec. Threshold is in cycles — retune per clk freq/node.

### The math

The law you must make true (engineers call it REL): if we stays 1 for 8 clocks

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

Compare model: (a == b) is 1 when every bit matches, else 0. (a > b) is ordinary number order on the unsigned value of the bits.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

The header says: clk,rst,we.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
we — write enable. 1 means store the data. 0 means leave the mailbox alone. It is one bit, so it is only 0 or 1.

### Outputs

The header says: timeout.
timeout — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: if we stays 1 for 8 clocks.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

reg [3:0] c; — storage. A reg keeps its value until a later line writes it.

assign timeout = (c==4'd8). The left side is not a notebook. It is recomputed whenever the right side changes. == is “are these numbers equal?” and the result is 1 or 0.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst || !we) c <= 0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else if (c!=4'd8) c <= c+1'b1. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. + is binary addition.

### Solution code

```verilog
module dut (input clk, input rst, input we, output timeout);
  reg [3:0] c;
  assign timeout=(c==4'd8);
  always @(posedge clk) begin
    if (rst || !we) c<=0;
    else if (c!=4'd8) c<=c+1'b1;
  end
endmodule
```
## P067 — IRQ mask + pending

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “IRQ mask + pending”.

The job, in one sentence: pend<=(pend|irq)&~ack; irq_out=|(pend&~mask)

Why this exists in a chip: PLIC baby. SoC.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone.

The mistake people make: ack same cycle as irq_in drop. mask polarity (1=mask off).

### The math

The law you must make true (engineers call it REL): pend<=(pend|irq)&~ack; irq_out=|(pend&~mask)

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

The header says: clk,rst,irq_in,mask,ack.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
irq_in — an input. The tester changes it. You only read it. It is 4 bits, a whole number from 0 to 15.
mask — an input. The tester changes it. You only read it. It is 4 bits, a whole number from 0 to 15.
ack — an input. The tester changes it. You only read it. It is 4 bits, a whole number from 0 to 15.

### Outputs

The header says: irq_out,pend.
irq_out — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.
pend — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 4 bits, a whole number from 0 to 15.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: pend<=(pend|irq)&~ack; irq_out=|(pend&~mask).

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

reg [3:0] p; assign pend=p; assign irq_out = |(p & ~mask); — storage. A reg keeps its value until a later line writes it.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

### Solution code

```verilog
module dut (input clk, input rst, input [3:0] irq_in, input [3:0] mask, input [3:0] ack, output irq_out, output [3:0] pend);
  reg [3:0] p; assign pend=p; assign irq_out = |(p & ~mask);
  always @(posedge clk) if (rst) p<=0; else p <= (p | irq_in) & ~ack;
endmodule
```
## P068 — Simple timer MMIO

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Simple timer MMIO”.

The job, in one sentence: free running; irq when cnt==wdata latch

Why this exists in a chip: OS tick. Compare match.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone.

The mistake people make: Never write the match register. irq level vs pulse (here pulse 1 cycle when equal).

### The math

The law you must make true (engineers call it REL): free running; irq when cnt==wdata latch

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

Compare model: (a == b) is 1 when every bit matches, else 0. (a > b) is ordinary number order on the unsigned value of the bits.

### Inputs

The header says: clk,rst,we,wdata.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
we — write enable. 1 means store the data. 0 means leave the mailbox alone. It is one bit, so it is only 0 or 1.
wdata — the data coming in, the value you might store or compute on. It is 8 bits, a whole number from 0 to 255.

### Outputs

The header says: cnt,irq.
cnt — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 8 bits, a whole number from 0 to 255.
irq — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: free running; irq when cnt==wdata latch.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

reg [7:0] c,m; — storage. A reg keeps its value until a later line writes it.

assign cnt = c; assign irq=(c==m). The left side is not a notebook. It is recomputed whenever the right side changes. == is “are these numbers equal?” and the result is 1 or 0.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) begin c <= 0; m<=8'hFF; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else begin c <= c+1'b1; if (we) m<=wdata; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. + is binary addition.

### Solution code

```verilog
module dut (input clk, input rst, input we, input [7:0] wdata, output [7:0] cnt, output irq);
  reg [7:0] c,m;
  assign cnt=c; assign irq=(c==m);
  always @(posedge clk) begin
    if (rst) begin c<=0; m<=8'hFF; end
    else begin c<=c+1'b1; if (we) m<=wdata; end
  end
endmodule
```
## P069 — Min/max unsigned 8

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Min/max unsigned 8”.

The job, in one sentence: combinational min and max

Why this exists in a chip: Sorting networks / pooling in NPUs.

When the output may change: No clock in the DUT. TB `#1` only spaces vectors. STA uses a virtual clock on ports. On 2 nm the same combo cloud may miss GHz — pipeline (see P-seq) rather than rewriting the Boolean.

The mistake people make: Signed data on unsigned < .

### The math

The law you must make true (engineers call it REL): combinational min and max

Time model: there is no memory. The outputs are a plain function of the inputs right now. Change an input and the output follows in the same moment. Write y = f(inputs). There is no q[n+1].

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

### Inputs

The header says: a,b.
a — an input. The tester changes it. You only read it. It is 8 bits, a whole number from 0 to 255.
b — an input. The tester changes it. You only read it. It is 8 bits, a whole number from 0 to 255.

### Outputs

The header says: mn,mx.
mn — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 8 bits, a whole number from 0 to 255.
mx — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 8 bits, a whole number from 0 to 255.

### How to solve it

Keep the module name that is already in the stub.

This one does not remember. Use assign, so the output is tied to the inputs like a light tied to switches. Do not build a flip-flop.

Make this true for every input, not just the three sample rows: combinational min and max.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

assign mn = (a<b)?a:b; assign mx=(a>b)?a:b. The left side is not a notebook. It is recomputed whenever the right side changes. cond ? yes : no is a tiny if.

### Solution code

```verilog
module dut (input [7:0] a, input [7:0] b, output [7:0] mn, output [7:0] mx);
  assign mn = (a<b)?a:b; assign mx=(a>b)?a:b;
endmodule
```
## P070 — Barrel shift left 8

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Barrel shift left 8”.

The job, in one sentence: y=a<<sh

Why this exists in a chip: CPU shifter. Combo muxes.

When the output may change: No clock in the DUT. TB `#1` only spaces vectors. STA uses a virtual clock on ports. On 2 nm the same combo cloud may miss GHz — pipeline (see P-seq) rather than rewriting the Boolean.

The mistake people make: sh>=8 is 0. Arithmetic vs logical (this is logical shl).

### The math

The law you must make true (engineers call it REL): y=a<<sh

Time model: there is no memory. The outputs are a plain function of the inputs right now. Change an input and the output follows in the same moment. Write y = f(inputs). There is no q[n+1].

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Shift model: moving bits left by k places multiplies by 2^k (new bits on the right are 0). Moving right by k divides by 2^k, throwing away the low bits.

### Inputs

The header says: a,sh[2:0].
a — an input. The tester changes it. You only read it. It is 8 bits, a whole number from 0 to 255.
sh — an input. The tester changes it. You only read it. It is 3 bits, a whole number from 0 to 7.

### Outputs

The header says: y.
y — the result this block must show. It is 8 bits, a whole number from 0 to 255.

### How to solve it

Keep the module name that is already in the stub.

This one does not remember. Use assign, so the output is tied to the inputs like a light tied to switches. Do not build a flip-flop.

Make this true for every input, not just the three sample rows: y=a<<sh.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

assign y = a << sh. The left side is not a notebook. It is recomputed whenever the right side changes. << shifts left (multiply by 2 per place).

### Solution code

```verilog
module dut (input [7:0] a, input [2:0] sh, output [7:0] y);
  assign y = a << sh;
endmodule
```
## P071 — Leading-zero count 8

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Leading-zero count 8”.

The job, in one sentence: normalize / FP cousin

Why this exists in a chip: FP adders and codecs. Priority encoder of zeros.

When the output may change: No clock in the DUT. TB `#1` only spaces vectors. STA uses a virtual clock on ports. On 2 nm the same combo cloud may miss GHz — pipeline (see P-seq) rather than rewriting the Boolean.

The mistake people make: a=0 → 8 not 7. Off-by-one.

### The math

The law you must make true (engineers call it REL): normalize / FP cousin

Time model: there is no memory. The outputs are a plain function of the inputs right now. Change an input and the output follows in the same moment. Write y = f(inputs). There is no q[n+1].

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

### Inputs

The header says: a.
a — an input. The tester changes it. You only read it. It is 8 bits, a whole number from 0 to 255.

### Outputs

The header says: n[3:0].
n — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 4 bits, a whole number from 0 to 15.

### How to solve it

Keep the module name that is already in the stub.

This one does not remember. Use assign, so the output is tied to the inputs like a light tied to switches. Do not build a flip-flop.

Make this true for every input, not just the three sample rows: normalize / FP cousin.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

assign n = a[7]?0:a[6]?1:a[5]?2:a[4]?3:a[3]?4:a[2]?5:a[1]?6:a[0]?7:8. The left side is not a notebook. It is recomputed whenever the right side changes. cond ? yes : no is a tiny if.

### Solution code

```verilog
module dut (input [7:0] a, output [3:0] n);
  assign n=a[7]?0:a[6]?1:a[5]?2:a[4]?3:a[3]?4:a[2]?5:a[1]?6:a[0]?7:8;
endmodule
```
## P072 — Hazard: combo loop (illegal) — documented fail

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Hazard: combo loop (illegal) — documented fail”.

The job, in one sentence: LEGAL version: registered toggle; README explains the illegal assign q=~q

Why this exists in a chip: We do **not** emit `assign q=~q` (hangs sim). This legal toggle shows the *intended* T-flop. Failure analysis: a combo loop fails Verilator UNOPTFLAT and Wafer settle cap.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone.

The mistake people make: If you write assign q=~q the sim never finishes — that is the failure this project documents.

### The math

The law you must make true (engineers call it REL): LEGAL version: registered toggle; README explains the illegal assign q=~q

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

The header says: clk,rst,en.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
en — an enable. The clock still ticks. This bit says whether the stored value may change. It is one bit, so it is only 0 or 1.

### Outputs

The header says: q.
q — the result this block must show. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: LEGAL version: registered toggle; README explains the illegal assign q=~q.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

### Solution code

```verilog
module dut (input clk, input rst, input en, output reg q);
  always @(posedge clk) if (rst) q<=0; else if (en) q<=~q;
endmodule
```
## P073 — TinyTapeout-style IO mux (sel pads)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “TinyTapeout-style IO mux (sel pads)”.

The job, in one sentence: sel picks counter vs UART nibble on pins

Why this exists in a chip: How a TT tile exposes two functions on 8 pads.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone. uo is registered to avoid pad glitches.

The mistake people make: sel changing mid-frame. Unregistered mux clocking analog scope looks noisy (we register).

### The math

The law you must make true (engineers call it REL): sel picks counter vs UART nibble on pins

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

### Inputs

The header says: clk,rst,sel,led,tx.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
sel — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.
led — an input. The tester changes it. You only read it. It is 8 bits, a whole number from 0 to 255.
tx — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.

### Outputs

The header says: uo[7:0].
uo — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 8 bits, a whole number from 0 to 255.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: sel picks counter vs UART nibble on pins.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) uo <= 0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else uo <= sel ? {7'd0, tx} : led. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. cond ? yes : no is a tiny if. { } glues bits into one bundle; the left name is the high bits.

### Solution code

```verilog
module dut (input clk, input rst, input sel, input [7:0] led, input tx, output reg [7:0] uo);
  always @(posedge clk) begin
    if (rst) uo<=0;
    else uo <= sel ? {7'd0, tx} : led;
  end
endmodule
```
## P074 — ASIC top wrapper (clk,rst,gpio) integrating counter

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “ASIC top wrapper (clk,rst,gpio) integrating counter”.

The job, in one sentence: instantiates the blinker — hierarchy for OpenLane top

Why this exists in a chip: OpenLane `top` module. NVIDIA chips are hierarchy × 1e6; this is 1 instance.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone.

The mistake people make: Wrong top name in config.json. Flatten vs hierarchy for LVS pin names.

### The math

The law you must make true (engineers call it REL): instantiates the blinker — hierarchy for OpenLane top

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

### Inputs

The header says: clk,rst.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.

### Outputs

The header says: gpio.
gpio — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 8 bits, a whole number from 0 to 255.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: instantiates the blinker — hierarchy for OpenLane top.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

reg [7:0] led; — storage. A reg keeps its value until a later line writes it.

assign gpio = led. The left side is not a notebook. It is recomputed whenever the right side changes.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

### Solution code

```verilog
module dut (input clk, input rst, output [7:0] gpio);
  reg [7:0] led;
  assign gpio = led;
  always @(posedge clk) if (rst) led<=0; else led<=led+1'b1;
endmodule
```
## P075 — Signoff checklist dummy (heartbeat + parity)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Signoff checklist dummy (heartbeat + parity)”.

The job, in one sentence: heartbeat toggle; parity of a counter — bring-up signature

Why this exists in a chip: First ATE pattern: toggling pin + known parity. NVIDIA uses much richer BIST; same idea.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone.

The mistake people make: No toggle → clk/rst board issue (not RTL). Parity wrong → stuck-at on cnt.

### The math

The law you must make true (engineers call it REL): heartbeat toggle; parity of a counter — bring-up signature

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

The header says: clk,rst.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.

### Outputs

The header says: hb,alive_par.
hb — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.
alive_par — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: heartbeat toggle; parity of a counter — bring-up signature.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

reg [7:0] c; — storage. A reg keeps its value until a later line writes it.

assign hb = c[0]; assign alive_par=^c. The left side is not a notebook. It is recomputed whenever the right side changes. ^ means XOR: 1 when the bits are different.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

### Solution code

```verilog
module dut (input clk, input rst, output hb, output alive_par);
  reg [7:0] c;
  assign hb=c[0]; assign alive_par=^c;
  always @(posedge clk) if (rst) c<=0; else c<=c+1'b1;
endmodule
```
## P076 — Multi-cycle path toy (valid every 4)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Multi-cycle path toy (valid every 4)”.

The job, in one sentence: capture din every 4 clocks

Why this exists in a chip: STA: set_multicycle_path 4. If you forget, setup fails at N2.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone. valid pulses every 4. dout stable between.

The mistake people make: SDC still 1-cycle → false STA fail. Or MCP=4 but data actually 1-cycle → silicon fail.

### The math

The law you must make true (engineers call it REL): capture din every 4 clocks

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

Compare model: (a == b) is 1 when every bit matches, else 0. (a > b) is ordinary number order on the unsigned value of the bits.

### Inputs

The header says: clk,rst,din.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
din — the data coming in, the value you might store or compute on. It is 8 bits, a whole number from 0 to 255.

### Outputs

The header says: dout,valid.
dout — the result this block must show. It is 8 bits, a whole number from 0 to 255.
valid — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: capture din every 4 clocks.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

reg [1:0] ph; — storage. A reg keeps its value until a later line writes it.

assign valid = (ph==2'd3). The left side is not a notebook. It is recomputed whenever the right side changes. == is “are these numbers equal?” and the result is 1 or 0.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) begin ph <= 0; dout<=0; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else — the leftover case, when every if above was no.

ph <= ph+1'b1. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. + is binary addition.

if (ph==2'd3) dout <= din. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

### Solution code

```verilog
module dut (input clk, input rst, input [7:0] din, output reg [7:0] dout, output valid);
  reg [1:0] ph;
  assign valid = (ph==2'd3);
  always @(posedge clk) begin
    if (rst) begin ph<=0; dout<=0; end
    else begin
      ph<=ph+1'b1;
      if (ph==2'd3) dout<=din;
    end
  end
endmodule
```
## P077 — Hold-danger: async input into one flop (bad CDC)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Hold-danger: async input into one flop (bad CDC)”.

The job, in one sentence: 1FF sample — metastability demo (legal RTL, bad CDC)

Why this exists in a chip: Contrast with P039 (2FF). NVIDIA would never ship this for async buttons.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone. q may be metastable — sim will not show that (0/1 only).

The mistake people make: FAILURE IS SILICON-ONLY: sim passes, chip rarely samples wrong. That's why we still write P039.

### The math

The law you must make true (engineers call it REL): 1FF sample — metastability demo (legal RTL, bad CDC)

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

### Inputs

The header says: clk,rst,async_in.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
async_in — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.

### Outputs

The header says: q.
q — the result this block must show. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: 1FF sample — metastability demo (legal RTL, bad CDC).

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

### Solution code

```verilog
module dut (input clk, input rst, input async_in, output reg q);
  always @(posedge clk) if (rst) q<=0; else q<=async_in;
endmodule
```
## P078 — Output registered UART bit (pad flop)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Output registered UART bit (pad flop)”.

The job, in one sentence: extra flop before pad — I/O delay control

Why this exists in a chip: OpenLane output delay; NVIDIA has output DDR PHYs. Same idea: flop at the edge.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone. tx_o is tx_i delayed 1.

The mistake people make: Forgetting this and missing output delay in SDC. Extra latency vs Wafer UART (add 1 bit time).

### The math

The law you must make true (engineers call it REL): extra flop before pad — I/O delay control

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

### Inputs

The header says: clk,rst,tx_i.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
tx_i — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.

### Outputs

The header says: tx_o.
tx_o — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: extra flop before pad — I/O delay control.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

### Solution code

```verilog
module dut (input clk, input rst, input tx_i, output reg tx_o);
  always @(posedge clk) if (rst) tx_o<=1'b1; else tx_o<=tx_i;
endmodule
```
## P079 — Constant ID register (JEDEC-style toy)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Constant ID register (JEDEC-style toy)”.

The job, in one sentence: id=0xA5 chip signature

Why this exists in a chip: Bring-up: read a known ID. Google/NVIDIA fuse real chipids; we hardcode.

When the output may change: No clock. ID is metal/const in GDS.

The mistake people make: Synth must not optimize the port away (keep output). If you `assign id=0` some flows strip it — use a keep attribute in real PDKs.

### The math

The law you must make true (engineers call it REL): id=0xA5 chip signature

Time model: there is no memory. The outputs are a plain function of the inputs right now. Change an input and the output follows in the same moment. Write y = f(inputs). There is no q[n+1].

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

### Inputs

The header says: none. This block has no input ports.

### Outputs

The header says: id[7:0].
id — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 8 bits, a whole number from 0 to 255.

### How to solve it

Keep the module name that is already in the stub.

This one does not remember. Use assign, so the output is tied to the inputs like a light tied to switches. Do not build a flip-flop.

Make this true for every input, not just the three sample rows: id=0xA5 chip signature.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

assign id = 8'hA5. The left side is not a notebook. It is recomputed whenever the right side changes.

### Solution code

```verilog
module dut (output [7:0] id);
  assign id = 8'hA5;
endmodule
```
## P080 — Debounce (2-sample)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Debounce (2-sample)”.

The job, in one sentence: clean updates if two samples agree

Why this exists in a chip: Buttons on a TT board. Not a 2FF CDC (that's P039) — it's a filter.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone. 2 clocks of agreement.

The mistake people make: Too fast clk → still bounces (need longer N). Mixing debounce with CDC incorrectly.

### The math

The law you must make true (engineers call it REL): clean updates if two samples agree

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Compare model: (a == b) is 1 when every bit matches, else 0. (a > b) is ordinary number order on the unsigned value of the bits.

### Inputs

The header says: clk,rst,noisy.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
noisy — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.

### Outputs

The header says: clean.
clean — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: clean updates if two samples agree.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

reg s0; — storage. A reg keeps its value until a later line writes it.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) begin s0 <= 0; clean<=0; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else — the leftover case, when every if above was no.

s0 <= noisy. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

if (s0==noisy) clean <= s0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

### Solution code

```verilog
module dut (input clk, input rst, input noisy, output reg clean);
  reg s0;
  always @(posedge clk) begin
    if (rst) begin s0<=0; clean<=0; end
    else begin
      s0<=noisy;
      if (s0==noisy) clean<=s0;
    end
  end
endmodule
```
## P081 — One-hot check flop (safety)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “One-hot check flop (safety)”.

The job, in one sentence: err if not one-hot

Why this exists in a chip: FSM encoding check. Formal in industry; this is a runtime bit.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone.

The mistake people make: 0 is not one-hot (err=1) — may false-fire in reset if you sample too early (we rst err=0).

### The math

The law you must make true (engineers call it REL): err if not one-hot

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Subtract model: d = (a − b) mod 2^W. If b is bigger than a, the result wraps. That wrap is the same pattern as two’s-complement negative numbers.

Compare model: (a == b) is 1 when every bit matches, else 0. (a > b) is ordinary number order on the unsigned value of the bits.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

The header says: clk,rst,oh[3:0].
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
oh — an input. The tester changes it. You only read it. It is 4 bits, a whole number from 0 to 15.

### Outputs

The header says: err.
err — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: err if not one-hot.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

wire one = (oh!=0) && ((oh & (oh-4'd1))==0); — a wire name for a value that is computed, not stored.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

### Solution code

```verilog
module dut (input clk, input rst, input [3:0] oh, output reg err);
  wire one = (oh!=0) && ((oh & (oh-4'd1))==0);
  always @(posedge clk) if (rst) err<=0; else err<=~one;
endmodule
```
## P082 — NMI latch

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “NMI latch”.

The job, in one sentence: sticky interrupt

Why this exists in a chip: Non-maskable. Sticky until ack.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone.

The mistake people make: ack never → stuck. nmi pulse shorter than a cycle missed if not captured (we flop it).

### The math

The law you must make true (engineers call it REL): sticky interrupt

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

### Inputs

The header says: clk,rst,nmi,ack.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
nmi — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.
ack — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.

### Outputs

The header says: pending.
pending — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: sticky interrupt.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) pending <= 0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else if (ack) pending <= 0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else if (nmi) pending <= 1. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

### Solution code

```verilog
module dut (input clk, input rst, input nmi, input ack, output reg pending);
  always @(posedge clk) begin
    if (rst) pending<=0;
    else if (ack) pending<=0;
    else if (nmi) pending<=1;
  end
endmodule
```
## P083 — Halt latch (CPU)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Halt latch (CPU)”.

The job, in one sentence: sticky halt

Why this exists in a chip: WFI/HALT. PicoSoC F op.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone.

The mistake people make: halted but PC still increments if the CPU ignores this pin (integrate with P051).

### The math

The law you must make true (engineers call it REL): sticky halt

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

### Inputs

The header says: clk,rst,halt_req.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
halt_req — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.

### Outputs

The header says: halted.
halted — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: sticky halt.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

### Solution code

```verilog
module dut (input clk, input rst, input halt_req, output reg halted);
  always @(posedge clk) if (rst) halted<=0; else if (halt_req) halted<=1;
endmodule
```
## P084 — Byte swap / endian helper

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Byte swap / endian helper”.

The job, in one sentence: y={a[7:0],a[15:8]}

Why this exists in a chip: Bus bridges. NVIDIA PCIe endpoint cousins.

When the output may change: No clock in the DUT. TB `#1` only spaces vectors. STA uses a virtual clock on ports. On 2 nm the same combo cloud may miss GHz — pipeline (see P-seq) rather than rewriting the Boolean.

The mistake people make: Doing it on 8-bit by mistake. No clock.

### The math

The law you must make true (engineers call it REL): y={a[7:0],a[15:8]}

Time model: there is no memory. The outputs are a plain function of the inputs right now. Change an input and the output follows in the same moment. Write y = f(inputs). There is no q[n+1].

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

### Inputs

The header says: a[15:0].
a — an input. The tester changes it. You only read it. It is 16 bits, a whole number from 0 to 65535.

### Outputs

The header says: y[15:0].
y — the result this block must show. It is 16 bits, a whole number from 0 to 65535.

### How to solve it

Keep the module name that is already in the stub.

This one does not remember. Use assign, so the output is tied to the inputs like a light tied to switches. Do not build a flip-flop.

Make this true for every input, not just the three sample rows: y={a[7:0],a[15:8]}.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

assign y = {a[7:0], a[15:8]}. The left side is not a notebook. It is recomputed whenever the right side changes. { } glues bits into one bundle; the left name is the high bits.

### Solution code

```verilog
module dut (input [15:0] a, output [15:0] y);
  assign y = {a[7:0], a[15:8]};
endmodule
```
## P085 — Mask-and-OR (atomic set bits toy, combo)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Mask-and-OR (atomic set bits toy, combo)”.

The job, in one sentence: y=old|setm

Why this exists in a chip: MMIO set-bits. CPU would register this (P023).

When the output may change: No clock in the DUT. TB `#1` only spaces vectors. STA uses a virtual clock on ports. On 2 nm the same combo cloud may miss GHz — pipeline (see P-seq) rather than rewriting the Boolean.

The mistake people make: Using XOR instead of OR. Combo only — no atomicity without a bus lock.

### The math

The law you must make true (engineers call it REL): y=old|setm

Time model: there is no memory. The outputs are a plain function of the inputs right now. Change an input and the output follows in the same moment. Write y = f(inputs). There is no q[n+1].

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

The header says: old,setm.
old — an input. The tester changes it. You only read it. It is 8 bits, a whole number from 0 to 255.
setm — an input. The tester changes it. You only read it. It is 8 bits, a whole number from 0 to 255.

### Outputs

The header says: y.
y — the result this block must show. It is 8 bits, a whole number from 0 to 255.

### How to solve it

Keep the module name that is already in the stub.

This one does not remember. Use assign, so the output is tied to the inputs like a light tied to switches. Do not build a flip-flop.

Make this true for every input, not just the three sample rows: y=old|setm.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

assign y = old | setm. The left side is not a notebook. It is recomputed whenever the right side changes. | means OR: 1 when either side is 1.

### Solution code

```verilog
module dut (input [7:0] old, input [7:0] setm, output [7:0] y);
  assign y = old | setm;
endmodule
```
## P086 — Pipeline bubble (valid bit)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Pipeline bubble (valid bit)”.

The job, in one sentence: valid marches with data

Why this exists in a chip: GPU/TPU pipelines always carry valid. Drop bubbles.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone.

The mistake people make: Data without valid. Valid without resetting data (X to ALU).

### The math

The law you must make true (engineers call it REL): valid marches with data

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

### Inputs

The header says: clk,rst,in_v,in_d.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
in_v — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.
in_d — an input. The tester changes it. You only read it. It is 8 bits, a whole number from 0 to 255.

### Outputs

The header says: out_v,out_d.
out_v — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.
out_d — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 8 bits, a whole number from 0 to 255.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: valid marches with data.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) begin out_v <= 0; out_d<=0; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else begin out_v <= in_v; if (in_v) out_d<=in_d; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

### Solution code

```verilog
module dut (input clk, input rst, input in_v, input [7:0] in_d, output reg out_v, output reg [7:0] out_d);
  always @(posedge clk) begin
    if (rst) begin out_v<=0; out_d<=0; end
    else begin out_v<=in_v; if (in_v) out_d<=in_d; end
  end
endmodule
```
## P087 — Fence / drain counter

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Fence / drain counter”.

The job, in one sentence: count in-flight; drain when 0

Why this exists in a chip: GPU warp drain / TPU MXU drain. busy_n=1 when empty.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone.

The mistake people make: issue and drain same cycle: cnt must +1-1. Underflow if drain when 0 (we guard).

### The math

The law you must make true (engineers call it REL): count in-flight; drain when 0

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

Subtract model: d = (a − b) mod 2^W. If b is bigger than a, the result wraps. That wrap is the same pattern as two’s-complement negative numbers.

Compare model: (a == b) is 1 when every bit matches, else 0. (a > b) is ordinary number order on the unsigned value of the bits.

### Inputs

The header says: clk,rst,issue,drain.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
issue — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.
drain — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.

### Outputs

The header says: busy_n.
busy_n — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: count in-flight; drain when 0.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

reg [3:0] c; — storage. A reg keeps its value until a later line writes it.

assign busy_n = (c==0). The left side is not a notebook. It is recomputed whenever the right side changes. == is “are these numbers equal?” and the result is 1 or 0.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) c <= 0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else — the leftover case, when every if above was no.

case ({issue,drain}) — pick one branch by the value in the parentheses. Like a menu.

2'b10: if (c!=4'hF) c <= c+1'b1. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. + is binary addition.

2'b01: if (c!=0) c <= c-1'b1. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. − is subtraction.

default: c<=c; — the branch for a value you did not list, so an illegal state cannot get stuck.

### Solution code

```verilog
module dut (input clk, input rst, input issue, input drain, output busy_n);
  reg [3:0] c;
  assign busy_n = (c==0);
  always @(posedge clk) begin
    if (rst) c<=0;
    else begin
      case ({issue,drain})
        2'b10: if (c!=4'hF) c<=c+1'b1;
        2'b01: if (c!=0) c<=c-1'b1;
        default: c<=c;
      endcase
    end
  end
endmodule
```
## P088 — One-bit ECC odd parity on 4-bit nibble

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “One-bit ECC odd parity on 4-bit nibble”.

The job, in one sentence: odd parity

Why this exists in a chip: SEC Hamming would be P096-class; this is the bit.

When the output may change: No clock in the DUT. TB `#1` only spaces vectors. STA uses a virtual clock on ports. On 2 nm the same combo cloud may miss GHz — pipeline (see P-seq) rather than rewriting the Boolean.

The mistake people make: Even vs odd. Using on a clock.

### The math

The law you must make true (engineers call it REL): odd parity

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

Keep the module name that is already in the stub.

This one does not remember. Use assign, so the output is tied to the inputs like a light tied to switches. Do not build a flip-flop.

Make this true for every input, not just the three sample rows: odd parity.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

assign p = ~^d. The left side is not a notebook. It is recomputed whenever the right side changes. ^ means XOR: 1 when the bits are different. ~ flips every bit.

### Solution code

```verilog
module dut (input [3:0] d, output p);
  assign p = ~^d;
endmodule
```
## P089 — Power-on counter (trim cycles)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Power-on counter (trim cycles)”.

The job, in one sentence: ready after 8 clocks from rst release

Why this exists in a chip: PLL lock stand-in. Don't start UART before ready.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone. ready is 0 during rst and 8 cycles after.

The mistake people make: Firmware ignoring ready. Count too small at slow boards / too big at GHz (cycles ≠ seconds).

### The math

The law you must make true (engineers call it REL): ready after 8 clocks from rst release

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

Compare model: (a == b) is 1 when every bit matches, else 0. (a > b) is ordinary number order on the unsigned value of the bits.

### Inputs

The header says: clk,rst.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.

### Outputs

The header says: ready.
ready — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: ready after 8 clocks from rst release.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

reg [3:0] c; — storage. A reg keeps its value until a later line writes it.

assign ready = (c==4'd8). The left side is not a notebook. It is recomputed whenever the right side changes. == is “are these numbers equal?” and the result is 1 or 0.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

### Solution code

```verilog
module dut (input clk, input rst, output ready);
  reg [3:0] c;
  assign ready = (c==4'd8);
  always @(posedge clk) if (rst) c<=0; else if (c!=4'd8) c<=c+1'b1;
endmodule
```
## P090 — Lockstep compare (dual flop)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Lockstep compare (dual flop)”.

The job, in one sentence: two FFs; mismatch if they disagree (SEU toy)

Why this exists in a chip: Safety CPUs / NVIDIA ECC-on-RF cousin. Both should match.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone.

The mistake people make: Sim never flips one FF — mismatch stays 0. In silicon SEU can set it. Don't treat sim PASS as radiation proof.

### The math

The law you must make true (engineers call it REL): two FFs; mismatch if they disagree (SEU toy)

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

The header says: clk,rst,d.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
d — the data coming in, the value you might store or compute on. It is one bit, so it is only 0 or 1.

### Outputs

The header says: q,mismatch.
q — the result this block must show. It is one bit, so it is only 0 or 1.
mismatch — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: two FFs; mismatch if they disagree (SEU toy).

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

reg q0,q1; assign q=q0; assign mismatch=q0^q1; — storage. A reg keeps its value until a later line writes it.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

### Solution code

```verilog
module dut (input clk, input rst, input d, output q, output mismatch);
  reg q0,q1; assign q=q0; assign mismatch=q0^q1;
  always @(posedge clk) if (rst) begin q0<=0; q1<=0; end else begin q0<=d; q1<=d; end
endmodule
```
## P091 — Rising-edge pulse (0→1 detector)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Rising-edge pulse (0→1 detector)”.

The job, in one sentence: pulse=1 for one cycle on 0→1 of d

Why this exists in a chip: IRQ edge, UART start-bit cousin, button click. Built from L03 flops.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone. pulse is registered (no combo glitch on a pad).

The mistake people make: Using combo d&~prev as a clock. Missing rst so first cycle false-fires. Sampling pulse on the same posedge it is made (TB race).

### The math

The law you must make true (engineers call it REL): pulse=1 for one cycle on 0→1 of d

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

The header says: clk,rst,d.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
d — the data coming in, the value you might store or compute on. It is one bit, so it is only 0 or 1.

### Outputs

The header says: pulse.
pulse — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: pulse=1 for one cycle on 0→1 of d.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

reg prev; — storage. A reg keeps its value until a later line writes it.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) begin prev <= 0; pulse<=0; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else begin pulse <= d & ~prev; prev <= d; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. & means AND: 1 only when both sides are 1. ~ flips every bit.

### Solution code

```verilog
module dut (input clk, input rst, input d, output reg pulse);
  reg prev;
  always @(posedge clk) begin
    if (rst) begin prev<=0; pulse<=0; end
    else begin pulse <= d & ~prev; prev <= d; end
  end
endmodule
```
## P092 — 4×4 combinational multiplier

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “4×4 combinational multiplier”.

The job, in one sentence: y=a*b unsigned

Why this exists in a chip: Datapath leaf of a tiny TPU/ALU. L02 width. On 130 nm this is the STA poster child.

When the output may change: No clock in the DUT. TB `#1` only spaces vectors. STA uses a virtual clock on ports. On 2 nm the same combo cloud may miss GHz — pipeline (see P-seq) rather than rewriting the Boolean.

The mistake people make: Treating 4×4 as 4-bit result (truncation). Signed * on unsigned ports. Checking y the same delta as inputs with a flop in the way (there is none).

### The math

The law you must make true (engineers call it REL): y=a*b unsigned

Time model: there is no memory. The outputs are a plain function of the inputs right now. Change an input and the output follows in the same moment. Write y = f(inputs). There is no q[n+1].

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Multiply model: product = a × b. A multiply-accumulate (MAC) is the recurrence p[n+1] = p[n] + a[n] × w[n]. That one line is most of a neural-net chip.

### Inputs

The header says: a[3:0],b[3:0].
a — an input. The tester changes it. You only read it. It is 4 bits, a whole number from 0 to 15.
b — an input. The tester changes it. You only read it. It is 4 bits, a whole number from 0 to 15.

### Outputs

The header says: y[7:0].
y — the result this block must show. It is 8 bits, a whole number from 0 to 255.

### How to solve it

Keep the module name that is already in the stub.

This one does not remember. Use assign, so the output is tied to the inputs like a light tied to switches. Do not build a flip-flop.

Make this true for every input, not just the three sample rows: y=a*b unsigned.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

assign y = a * b. The left side is not a notebook. It is recomputed whenever the right side changes. * is multiplication.

### Solution code

```verilog
module dut (input [3:0] a, input [3:0] b, output [7:0] y);
  assign y = a * b;
endmodule
```
## P093 — UART RX 8N1 (1 clk/bit, Wafer cousin)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “UART RX 8N1 (1 clk/bit, Wafer cousin)”.

The job, in one sentence: start+8+stop; stb 1-cycle when byte landed

Why this exists in a chip: Mate of P021 TX. Same oversampled-by-1 contract as Wafer UART (not 16× baud).

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone. sample rx on posedge. start is 0. stop must be 1 or frame is dropped.

The mistake people make: Feeding TX bits on the wrong edge. Not waiting 10 clocks. Framing error silent (we drop). Wafer: paste DUT, toggle rx each Step.

### The math

The law you must make true (engineers call it REL): start+8+stop; stb 1-cycle when byte landed

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

Compare model: (a == b) is 1 when every bit matches, else 0. (a > b) is ordinary number order on the unsigned value of the bits.

### Inputs

The header says: clk,rst,rx.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
rx — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.

### Outputs

The header says: data,stb.
data — the data coming in, the value you might store or compute on. It is 8 bits, a whole number from 0 to 255.
stb — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: start+8+stop; stb 1-cycle when byte landed.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

reg [3:0] bitn; reg [7:0] sh; reg busy; — storage. A reg keeps its value until a later line writes it.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) begin busy <= 0; bitn<=0; sh<=0; data<=0; stb<=0; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else — the leftover case, when every if above was no.

stb <= 1'b0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

if (!busy) begin — a question. Only the matching branch runs.

if (rx==1'b0) begin busy <= 1; bitn<=0; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

end else begin

if (bitn<4'd8) begin sh <= {rx, sh[7:1]}; bitn<=bitn+1'b1; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. + is binary addition. { } glues bits into one bundle; the left name is the high bits.

else — the leftover case, when every if above was no.

busy <= 0. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

if (rx==1'b1) begin data <= sh; stb<=1; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

### Solution code

```verilog
module dut (input clk, input rst, input rx, output reg [7:0] data, output reg stb);
  reg [3:0] bitn; reg [7:0] sh; reg busy;
  always @(posedge clk) begin
    if (rst) begin busy<=0; bitn<=0; sh<=0; data<=0; stb<=0; end
    else begin
      stb <= 1'b0;
      if (!busy) begin
        if (rx==1'b0) begin busy<=1; bitn<=0; end
      end else begin
        if (bitn<4'd8) begin sh <= {rx, sh[7:1]}; bitn<=bitn+1'b1; end
        else begin
          busy<=0;
          if (rx==1'b1) begin data<=sh; stb<=1; end
        end
      end
    end
  end
endmodule
```
## P094 — GPIO pad with output-enable (tri-state)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “GPIO pad with output-enable (tri-state)”.

The job, in one sentence: oe=1 drives pad; oe=0 Hi-Z; sample<=pad

Why this exists in a chip: How a real pin works. NVIDIA GPIO banks are this × hundreds + schmitt + pull.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone. TB must drive pad when oe=0 (pull-up model: we drive from TB).

The mistake people make: Two drivers (DUT+TB both driving). Leaving pad Z and expecting 1. Using pad as clock.

### The math

The law you must make true (engineers call it REL): oe=1 drives pad; oe=0 Hi-Z; sample<=pad

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

### Inputs

The header says: clk,rst,oe,drv.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
oe — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.
drv — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.

### Outputs

The header says: pad,sample.
sample — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

Also inout: pad. An inout is a wire that sometimes drives and sometimes listens. It needs an output-enable, or two drivers fight.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: oe=1 drives pad; oe=0 Hi-Z; sample<=pad.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

assign pad = oe ? drv : 1'bz. The left side is not a notebook. It is recomputed whenever the right side changes. cond ? yes : no is a tiny if.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

### Solution code

```verilog
module dut (input clk, input rst, input oe, input drv, inout pad, output reg sample);
  assign pad = oe ? drv : 1'bz;
  always @(posedge clk) if (rst) sample<=0; else sample<=pad;
endmodule
```
## P095 — TMR majority voter (SEU)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “TMR majority voter (SEU)”.

The job, in one sentence: y=(a&b)|(b&c)|(a&c)

Why this exists in a chip: Triple modular redundancy. Lockstep (P090) detects; TMR votes. Space/auto/NVIDIA RAS cousin.

When the output may change: No clock in the DUT. TB `#1` only spaces vectors. STA uses a virtual clock on ports. On 2 nm the same combo cloud may miss GHz — pipeline (see P-seq) rather than rewriting the Boolean.

The mistake people make: Two-input mux instead of majority. Using voter output as a clock. Combo glitch if a,b,c skew (register inputs).

### The math

The law you must make true (engineers call it REL): y=(a&b)|(b&c)|(a&c)

Time model: there is no memory. The outputs are a plain function of the inputs right now. Change an input and the output follows in the same moment. Write y = f(inputs). There is no q[n+1].

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

The header says: a,b,c.
a — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.
b — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.
c — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.

### Outputs

The header says: y.
y — the result this block must show. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one does not remember. Use assign, so the output is tied to the inputs like a light tied to switches. Do not build a flip-flop.

Make this true for every input, not just the three sample rows: y=(a&b)|(b&c)|(a&c).

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

assign y = (a&b) | (b&c) | (a&c). The left side is not a notebook. It is recomputed whenever the right side changes. & means AND: 1 only when both sides are 1. | means OR: 1 when either side is 1.

### Solution code

```verilog
module dut (input a, input b, input c, output y);
  assign y = (a&b) | (b&c) | (a&c);
endmodule
```
## P096 — Hamming(7,4) encoder

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Hamming(7,4) encoder”.

The job, in one sentence: SEC code: 4 data + 3 parity

Why this exists in a chip: ECC leaf before P075 memory. NVIDIA HBM ECC is the grown-up version.

When the output may change: No clock in the DUT. TB `#1` only spaces vectors. STA uses a virtual clock on ports. On 2 nm the same combo cloud may miss GHz — pipeline (see P-seq) rather than rewriting the Boolean.

The mistake people make: Parity equations swapped (won't decode). Checking 8-bit width. Using as a clock.

### The math

The law you must make true (engineers call it REL): SEC code: 4 data + 3 parity

Time model: there is no memory. The outputs are a plain function of the inputs right now. Change an input and the output follows in the same moment. Write y = f(inputs). There is no q[n+1].

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

The header says: d[3:0].
d — the data coming in, the value you might store or compute on. It is 4 bits, a whole number from 0 to 15.

### Outputs

The header says: c[6:0].
c — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 7 bits, a whole number from 0 to 127.

### How to solve it

Keep the module name that is already in the stub.

This one does not remember. Use assign, so the output is tied to the inputs like a light tied to switches. Do not build a flip-flop.

Make this true for every input, not just the three sample rows: SEC code: 4 data + 3 parity.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

wire p0 = d[0]^d[1]^d[3]; — a wire name for a value that is computed, not stored.

wire p1 = d[0]^d[2]^d[3]; — a wire name for a value that is computed, not stored.

wire p2 = d[1]^d[2]^d[3]; — a wire name for a value that is computed, not stored.

assign c = {d[3], d[2], d[1], p2, d[0], p1, p0}. The left side is not a notebook. It is recomputed whenever the right side changes. { } glues bits into one bundle; the left name is the high bits.

### Solution code

```verilog
module dut (input [3:0] d, output [6:0] c);
  wire p0 = d[0]^d[1]^d[3];
  wire p1 = d[0]^d[2]^d[3];
  wire p2 = d[1]^d[2]^d[3];
  assign c = {d[3], d[2], d[1], p2, d[0], p1, p0};
endmodule
```
## P097 — Power-domain isolation clamp

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Power-domain isolation clamp”.

The job, in one sentence: when iso=1 output clamps 0; else flop

Why this exists in a chip: UPF cousin. NVIDIA/Google multi-rail chips clamp crossing nets so a powered-down island does not X-flood.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone. iso is a *level* from a controller, not a clock. Clamp is combo after the flop (or a dedicated ISO cell in the PDK).

The mistake people make: Forgetting iso on a real UPF flow → X in sim, sneak current in silicon. Using iso as reset (different spec). Combo AND on clk (that's P041, illegal).

### The math

The law you must make true (engineers call it REL): when iso=1 output clamps 0; else flop

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

### Inputs

The header says: clk,rst,iso,d.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
iso — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.
d — the data coming in, the value you might store or compute on. It is one bit, so it is only 0 or 1.

### Outputs

The header says: q.
q — the result this block must show. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: when iso=1 output clamps 0; else flop.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

reg f; — storage. A reg keeps its value until a later line writes it.

assign q = iso ? 1'b0 : f. The left side is not a notebook. It is recomputed whenever the right side changes. cond ? yes : no is a tiny if.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

### Solution code

```verilog
module dut (input clk, input rst, input iso, input d, output q);
  reg f;
  assign q = iso ? 1'b0 : f;
  always @(posedge clk) if (rst) f<=0; else f<=d;
endmodule
```
## P098 — JTAG TAP FSM (IEEE 1149.1 toy: TLR/RTI/Shift-DR)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “JTAG TAP FSM (IEEE 1149.1 toy: TLR/RTI/Shift-DR)”.

The job, in one sentence: 0=reset 1=idle 2=shift-DR 3=update-DR

Why this exists in a chip: Board test / DFT. NVIDIA ships a real TAP + scan (P064). This is the state machine only.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone. tck is clk. TMS sampled on posedge (1149.1). We collapse 16 states to 4 teaching states.

The mistake people make: Wrong TMS sequence (need 5×1 to reset in real TAP; we rst pin instead). Shifting on the wrong edge vs TDO.

### The math

The law you must make true (engineers call it REL): 0=reset 1=idle 2=shift-DR 3=update-DR

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

State-machine model: state[n+1] = δ(state[n], inputs). Moore: the output depends only on the square you are standing on. Mealy: the input can turn the lamp on in the same tick, output = λ(state, inputs).

### Inputs

The header says: clk,rst,tms.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
tms — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.

### Outputs

The header says: state[1:0],tdo.
state — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 2 bits, a whole number from 0 to 3.
tdo — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: 0=reset 1=idle 2=shift-DR 3=update-DR.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

reg [1:0] st; reg [3:0] dr; — storage. A reg keeps its value until a later line writes it.

assign state = st; assign tdo=dr[0]. The left side is not a notebook. It is recomputed whenever the right side changes.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) begin st <= 2'd0; dr<=4'hA; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else — the leftover case, when every if above was no.

2'd0: st <= tms ? 2'd0 : 2'd1. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. cond ? yes : no is a tiny if.

2'd1: st <= tms ? 2'd2 : 2'd1. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. cond ? yes : no is a tiny if.

2'd2: begin dr <= {1'b1, dr[3:1]}; st<= tms ? 2'd3 : 2'd2; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. cond ? yes : no is a tiny if. { } glues bits into one bundle; the left name is the high bits.

default: st <= tms ? 2'd0 : 2'd1; — the branch for a value you did not list, so an illegal state cannot get stuck.

### Solution code

```verilog
module dut (input clk, input rst, input tms, output [1:0] state, output tdo);
  reg [1:0] st; reg [3:0] dr;
  assign state=st; assign tdo=dr[0];
  always @(posedge clk) begin
    if (rst) begin st<=2'd0; dr<=4'hA; end
    else case (st)
      2'd0: st <= tms ? 2'd0 : 2'd1;
      2'd1: st <= tms ? 2'd2 : 2'd1;
      2'd2: begin dr<={1'b1, dr[3:1]}; st<= tms ? 2'd3 : 2'd2; end
      default: st <= tms ? 2'd0 : 2'd1;
    endcase
  end
endmodule
```
## P099 — SRAM BIST March-C toy (4×8)

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “SRAM BIST March-C toy (4×8)”.

The job, in one sentence: write 0.. then read 0; fail if mismatch

Why this exists in a chip: Production test. NVIDIA BIST engines are this algorithm on compiled SRAMs. Teaching: 4 words, data 8'h00 then 8'hFF.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone. go is a pulse; done sticks until rst. Checker uses the same clock as the array (no CDC).

The mistake people make: Checking during the write cycle (data not yet in array). go level-held retriggering. Too few patterns (real March C- has ↑w0 ↑r0w1 …).

### The math

The law you must make true (engineers call it REL): write 0.. then read 0; fail if mismatch

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

Memory model: M[address] is a stored word. Write: if write-enable is 1 then M[addr] := data. Read: data_out = M[addr].

Compare model: (a == b) is 1 when every bit matches, else 0. (a > b) is ordinary number order on the unsigned value of the bits.

### Inputs

The header says: clk,rst,go.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.
go — an input. The tester changes it. You only read it. It is one bit, so it is only 0 or 1.

### Outputs

The header says: fail,done.
fail — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.
done — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: write 0.. then read 0; fail if mismatch.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

reg [7:0] mem [0:3]; — a row of mailboxes (an array of registers). The first brackets are how wide each mailbox is. The second brackets are how many mailboxes.

reg [2:0] ph; reg [1:0] idx; reg run; — storage. A reg keeps its value until a later line writes it.

integer i; — a loop counter used at time 0 to clear memory. It is not a chip pin.

initial — this runs once at the start of simulation to fill memory with 0. A real chip does not run “initial”. Reset or a ROM case is what silicon actually uses.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

if (rst) begin fail <= 0; done<=0; ph<=0; idx<=0; run<=0; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else if (go) begin run <= 1; fail<=0; done<=0; ph<=0; idx<=0; end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value.

else if (run) begin — the next question, asked only if the earlier ifs were no.

case (ph) — pick one branch by the value in the parentheses. Like a menu.

3'd0: begin mem[idx] <= 8'h00; idx<=idx+1'b1; if (idx==2'd3) begin idx<=0; ph<=3'd1; end end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. + is binary addition. == is “are these numbers equal?” and the result is 1 or 0.

3'd1: begin if (mem[idx]!==8'h00) fail <= 1; idx<=idx+1'b1; if (idx==2'd3) begin idx<=0; ph<=3'd2; end end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. + is binary addition. == is “are these numbers equal?” and the result is 1 or 0.

3'd2: begin mem[idx] <= 8'hFF; idx<=idx+1'b1; if (idx==2'd3) begin idx<=0; ph<=3'd3; end end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. + is binary addition. == is “are these numbers equal?” and the result is 1 or 0.

3'd3: begin if (mem[idx]!==8'hFF) fail <= 1; idx<=idx+1'b1; if (idx==2'd3) begin ph<=3'd4; done<=1; run<=0; end end. The <= is a non-blocking write: “after this clock tick, the left side becomes the right side.” It does not change halfway through the block, so every flip-flop sees the old value. + is binary addition. == is “are these numbers equal?” and the result is 1 or 0.

default: run<=0; — the branch for a value you did not list, so an illegal state cannot get stuck.

### Solution code

```verilog
module dut (input clk, input rst, input go, output reg fail, output reg done);
  reg [7:0] mem [0:3];
  reg [2:0] ph; reg [1:0] idx; reg run;
  integer i;
  initial for(i=0;i<4;i=i+1) mem[i]=8'hXX;
  always @(posedge clk) begin
    if (rst) begin fail<=0; done<=0; ph<=0; idx<=0; run<=0; end
    else if (go) begin run<=1; fail<=0; done<=0; ph<=0; idx<=0; end
    else if (run) begin
      case (ph)
        3'd0: begin mem[idx]<=8'h00; idx<=idx+1'b1; if (idx==2'd3) begin idx<=0; ph<=3'd1; end end
        3'd1: begin if (mem[idx]!==8'h00) fail<=1; idx<=idx+1'b1; if (idx==2'd3) begin idx<=0; ph<=3'd2; end end
        3'd2: begin mem[idx]<=8'hFF; idx<=idx+1'b1; if (idx==2'd3) begin idx<=0; ph<=3'd3; end end
        3'd3: begin if (mem[idx]!==8'hFF) fail<=1; idx<=idx+1'b1; if (idx==2'd3) begin ph<=3'd4; done<=1; run<=0; end end
        default: run<=0;
      endcase
    end
  end
endmodule
```
## P100 — Final: blink+id+parity bring-up kit

### Where this lives

This is a tape-out project. The same words could go through synthesis and place-and-route onto a small silicon chip. You are looking at the block that would become gates.

### Why you are doing this

You are building “Final: blink+id+parity bring-up kit”.

The job, in one sentence: counter + const ID + parity — suggested first GDS

Why this exists in a chip: Combines P007+P079. Best first TinyTapeout: prove clk, rst, pads.

When the output may change: All architectural state updates on posedge clk. Hold rst ≥1 posedge. Sample outputs on negedge in the TB. Wafer Step = one period. TinyTapeout ~10–50 MHz; a 2 nm GPU would run this block as a leaf at GHz with a shallower combo cone.

The mistake people make: Any pad swapped on the board. rst tied wrong. This is the project you should actually harden first.

### The math

The law you must make true (engineers call it REL): counter + const ID + parity — suggested first GDS

Time model: call a clock tick n. Memory you can read now is q[n]. The value written on this tick is q[n+1]. Between ticks, q stays still even if the inputs wiggle.

Bit model: one wire is a bit in {0, 1}. A W-bit bundle is a whole number x = b0×2^0 + b1×2^1 + … + b(W−1)×2^(W−1). The rightmost bit is the ones place.

Add model: for a W-bit result, sum = (a + b) mod 2^W. The carry (or the extra top bit) is 1 exactly when a + b does not fit, that is when a + b ≥ 2^W.

Boolean model: AND (∧, &) is 1 only if both sides are 1. OR (∨, |) is 1 if either side is 1. XOR (⊕, ^) is 1 if the sides differ. NOT (¬, ~) flips 0 and 1.

### Inputs

The header says: clk,rst.
clk — the clock, a drumbeat. A flip-flop writes only when this goes from 0 to 1. It is one bit, so it is only 0 or 1.
rst — reset, the eraser. 1 means clear the memory (usually back to 0). It is one bit, so it is only 0 or 1.

### Outputs

The header says: led,id,par.
led — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 8 bits, a whole number from 0 to 255.
id — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is 8 bits, a whole number from 0 to 255.
par — an output you must drive. If nobody drives it, the wire is X (unknown) and the check fails. It is one bit, so it is only 0 or 1.

### How to solve it

Keep the module name that is already in the stub.

This one remembers. Write always @(posedge clk) and use <= inside it, so the write happens on the tick and not halfway through the line. Reset should clear the memory on that same tick (unless the problem says the reset is asynchronous).

Make this true for every input, not just the three sample rows: counter + const ID + parity — suggested first GDS.

Press Submit. The same inputs go into your module and into a hidden answer. Every output bit must match, including secret tests you cannot see.

If you are stuck, read “How the solution works” below, then hide it and try to write the same idea in your own lines.

### How the solution works

Module dut, line by line:

reg [7:0] c; — storage. A reg keeps its value until a later line writes it.

assign led = c; assign id=8'hA5; assign par=^c. The left side is not a notebook. It is recomputed whenever the right side changes. ^ means XOR: 1 when the bits are different.

always @(posedge clk) — on each rising edge of clk (0 becomes 1), do the writes below. This is the only moment stored bits change.

### Solution code

```verilog
module dut (input clk, input rst, output [7:0] led, output [7:0] id, output par);
  reg [7:0] c;
  assign led=c; assign id=8'hA5; assign par=^c;
  always @(posedge clk) if (rst) c<=0; else c<=c+1'b1;
endmodule
```
