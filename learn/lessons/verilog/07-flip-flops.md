# Verilog 7 — The notebook that writes on the clock

On a rising edge, if reset is 1, write 0. Otherwise write the next value. During the edge you still see the old number. That is `<=`.

Blink is this counter on lights. Reset, then Step. `led` walks 00, 01, 02. After 256 clocks an 8-bit counter is 0 again, because 256 mod 256 is 0. Do not rewrite blink.

An enable belongs on the data, not on the clock:

```verilog
always @(posedge clk) begin
  if (rst) q <= 1'b0;
  else if (en) q <= d;
end
```

That is [examples/dff_en.v](../examples/dff_en.v). `clk & en` makes a skinny pulse. After routing, the pulse can vanish, and signoff fails. These labs teach a 20 ns clock. If the logic in front of the flop is slower than that, add another flop or slow the clock. Do not delete the reset to silence a warning.
