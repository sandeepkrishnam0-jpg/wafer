# SystemVerilog 1 — The words a SoC team actually types

Everything you just said in Verilog is still true. SystemVerilog adds words so the tools can tell a flop from a latch without guessing.

| You write | Where it runs |
|---|---|
| `wire`, `reg`, `assign`, `always` | This lab, Icarus, or Verilator |
| `logic`, `always_ff`, `always_comb` | Verilator or a recent Icarus |
| `interface`, `package`, `assert` | Verilator, not this editor |

If Elaborate fails on `logic`, that is the lesson working. Do not “fix” blink by rewriting it as SystemVerilog. Read the next pages, run `sv_dff.sv` outside, and keep blink as the Verilog you can see on the waves.

Signoff tools consume either spelling. They care that the flop stayed a flop.
