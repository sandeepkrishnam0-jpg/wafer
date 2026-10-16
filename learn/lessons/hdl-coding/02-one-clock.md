# HDL coding 2 — One clock

## Where

The drumbeat. Almost every notebook in a beginner block shares it.

## Why

`always @(posedge clk or posedge clk2)` is two domains. Bits that cross without a handshake tear. Gating the clock with `assign clk_g = clk & en` makes a skinny pulse that fails timing. Use a clock enable: the flop still sees `clk`, and `en` picks whether to load.

## The math

Enable form: `q <= en ? d : q`. On edges where `en` is 0, `q` stays. The clock period does not change.

## Try this

[examples/dff_en.v](../examples/dff_en.v). Blink has no enable; it always adds 1. Leave blink’s clock alone.

## Reset

Prefer synchronous reset in this lab (`if (rst)` inside the posedge block), matching blink and PicoSoC. Active-low `rst_n` must be compared against 0, not 1.
