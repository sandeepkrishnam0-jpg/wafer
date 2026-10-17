# Verilog 3 — Say the number, then say if it remembers

`1'b0` is one bit, value 0. `8'd255` is eight bits, value 255. `8'hA5` is 165 in decimal. A bare `255` does not tell the tool the width. Do not make it guess.

A `wire` is a connection. It does not remember. A `reg` is a name a procedure assigns. Here is the sentence that makes people pros: **a reg is a flip-flop only when you assign it with `<=` inside `always @(posedge clk)`.**

The ALU’s `y` is a `reg` and it is **not** a flop, because the always is `@(*)`. Blink’s `led` is a `reg` and it **is** a flop. Open both labs and find those two lines. Do not change them.

SystemVerilog later replaces this argument with `logic`. This lab stays on `wire` and `reg` so you can see the difference. Signoff checks widths and clocks, not which of those two words you prefer, as long as the hardware you built is the hardware you named.
