# 4. Wafer

Wafer is **this repo’s browser lab**. Event queue after Icarus, waves after GTKWave, labs after PicoSoC.

Full UI: [MANUAL.md](../../MANUAL.md). Install: [INSTALL.md](../../INSTALL.md).

## 4.1 When to use it

- You want **one clock per keypress** and to see NBA (`<=`) update after the block
- PicoSoC `HELLO`, GPIO, Wishbone, ALU, UART TX labs
- Teaching `always @(posedge clk)` vs `always @(*)`

## 4.2 How it maps to Icarus

| Icarus | Wafer |
|---|---|
| `iverilog` | **Elaborate** |
| `always #5 clk=~clk` | hidden harness clock |
| `$dumpvars` + GTKWave | Waves pane |
| `$display` | Console / UART |
| poke TB regs | Probe panel |

You **do not** write a testbench module for Wafer. Name the top `blink`, `alu`, `uart_tx`, `soc`, or `picocore` (or switch labs), keep `clk` and `rst`.

## 4.3 What runs here

Verilog-2001 subset: ANSI ports, `assign`, `always @(*)` / `posedge`, NBA, memories, `$display`.  
No `generate`, no SystemVerilog `logic`/`always_ff`, no `$dumpfile`.

**Rule:** L01–L06 examples in this guide are Wafer-safe unless the header says `RUN: icarus, verilator` only. L07–L10 often need Icarus/Verilator.

## 4.4 Study loop with this folder

1. Open an `rtl/exNNN.v` from L01–L03.
2. Copy the **module only** (skip `ifdef SIM`).
3. Pick the closest lab (ALU for combo, blinker for flops, UART for shifters).
4. Elaborate → Step. Confirm the header’s `REL:` line on the die.
