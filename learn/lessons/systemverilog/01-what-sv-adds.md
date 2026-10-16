# SystemVerilog 1 — What it adds

## Where

SystemVerilog (IEEE 1800) is Verilog plus types, always-kinds, packages, interfaces, and assertions. Industry RTL is usually SystemVerilog. This lab speaks a Verilog-2001 subset.

## Why

The extra words remove ambiguity: `always_ff` cannot silently become a latch as easily as a sloppy `always`. They also do not parse in Wafer. Pasting them makes Elaborate fail. That is expected.

## What to use where

| You write | Run it in |
|---|---|
| `wire` / `reg` / `assign` / `always` | Wafer, Icarus, or Verilator |
| `logic`, `always_ff`, `always_comb` | Verilator or a recent Icarus |
| `interface`, `package`, `assert` | Verilator (`--assert` for assertions) |
| UVM classes | A SystemVerilog simulator, not Wafer |

## Try this

Keep using the existing labs for simulation in the browser. Read the next SV lessons to see the same circuit written the way a company file would look. Do not replace `blink` or the ALU with SV.

## Rule

If a lesson’s header says “not Wafer”, do not paste it into the editor and expect a wave.
