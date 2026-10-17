# Verilog 8 — A notebook with names

A state machine is a flip-flop whose next value depends on the current name and the inputs.

Idle and busy. Input `go`. Output `busy` is 1 only while we are in busy. That is [examples/moore_go.v](../examples/moore_go.v). Paste that if you want the short one.

The UART lab is the long one: idle, then a start bit, eight data bits, and a stop bit. Step it and watch the bit index. Leave `uart_tx` alone.

When the block gets hard to read, split it. One `always @(*)` decides the next state. One `always @(posedge clk)` stores it. PicoSoC keeps the decision and the register together, and that is legal. Do not refactor PicoSoC to practice the split.

At signoff, each state is still flops, and the decision is still gates between them. The names do not appear in the GDS. The timing of those gates does.
