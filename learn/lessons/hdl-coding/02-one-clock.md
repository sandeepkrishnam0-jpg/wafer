# Coding 2 — One clock, and reset that you can point at

One drumbeat in a block you are learning. Bits that cross into a second clock need a handshake. Skip that until the one-clock designs are boring.

Enable is data:

```verilog
q <= en ? d : q;
```

`assign clk_g = clk & en` is how a pulse dies in routing. Signoff will show a clock that does not reach the flop.

Reset every register you will read, or the wave starts as X and X is not 0. Blink and PicoSoC use synchronous reset inside the posedge block. Copy that habit. Active-low `rst_n` is compared with 0, not with 1. Getting the polarity wrong makes a live chip look dead.
