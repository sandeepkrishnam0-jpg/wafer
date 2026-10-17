# Verilog 1 — I am not writing a program

Sit with me. A C function runs steps and returns one answer. We are not doing that. We are naming wires, and we are saying when those wires change.

A bit is 0 or 1. Eight bits hold 0 through 255, because 2^8 − 1 is 255. There is no return.

Say this AND out loud: y is 1 only when a is 1 and b is 1. If a is 1 and b is 0, y is 0 in the same instant. No clock.

```verilog
module and2 (input a, input b, output y);
  assign y = a & b;
endmodule
```

That file is [examples/and2.v](../examples/and2.v). The ALU lab is the same idea with more operations. Open the ALU and poke `op`, `a`, and `b`. Do not edit it.

Blink is the other half of a SoC. `led` changes only after the clock rises, and it remembers. Decisions are combo, like the ALU. Memory is flops, like blink.

On the way to silicon, synthesis keeps the gates and the flops and throws away your comments. Signoff asks whether the value still arrives before the next clock. If the story was a program, the metal will not match it.
