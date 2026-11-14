# Sit with me: Verilog, SystemVerilog, and a chip you could sign

These pages are spoken lessons. The examples are the same as before. The labs were not rewritten.

Read them here, or open **Handbook → HDL lessons** in the app. Each lab has a button, **From this RTL to signoff**. Short names such as RTL, DRC, and LVS are spelled out in [Abbreviations](00-abbreviations.md). The same list is in the app under Help.

| If you can say this out loud | Open |
|---|---|
| y is 1 only when a and b are both 1 | [Verilog 1](verilog/01-wires-not-programs.md) and the ALU lab |
| A reg is not a flip-flop unless a clock writes it | [Verilog 3](verilog/03-numbers-wire-reg.md) |
| `<=` means everyone reads the old value first | [Verilog 5](verilog/05-always-and-nba.md) and blink |
| `always_ff` is the company spelling of that flip-flop | [SystemVerilog 2](systemverilog/02-logic-and-always-ff.md) |
| I will not sign until timing, the design-rule check (DRC), and the layout-versus-schematic check (LVS) agree with the waves | [RTL to signoff](signoff/01-from-rtl-to-gds.md) |

Paste-in sheets that are **not** the labs: [examples/](examples/README.md).
