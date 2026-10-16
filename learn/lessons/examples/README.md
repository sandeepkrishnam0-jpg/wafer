# Lesson sheets

These files are new. They are not the Labs and not the level-100 examples. Nothing in `src/lib/soc/examples.ts` or `learn/levels/` was edited for this course.

| Sheet | Wafer? | Existing example that already teaches it |
|---|---|---|
| [and2.v](and2.v) | Yes | L01 `ex001` (1-bit AND). Leave that file. |
| [mux2.v](mux2.v) | Yes | ALU lab is the bigger mux (`case` on `op`). |
| [dff_en.v](dff_en.v) | Yes | Blink lab is a counter, not an enable flop. |
| [moore_go.v](moore_go.v) | Yes | UART lab is the long shifter FSM. |
| [sv_dff.sv](sv_dff.sv) | No | Same idea as blink’s reset flop, written with `always_ff`. |

Paste a `.v` sheet into the editor if you want a blank module. Switch back to PicoSoC, UART, ALU, Wishbone, or blink from the project list to return to the original example.
