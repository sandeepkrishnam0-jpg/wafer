# Sheets you may paste. Labs you may not edit.

I added these so you can type a clean module without touching blink, the ALU, UART, Wishbone, or PicoSoC.

| Sheet | Run it where | The lab that already teaches it |
|---|---|---|
| [and2.v](and2.v) | This app | L01 example 001, and the ALU’s AND opcode |
| [mux2.v](mux2.v) | This app | ALU `case` on `op` |
| [dff_en.v](dff_en.v) | This app | Blink, which counts instead of loading `d` |
| [moore_go.v](moore_go.v) | This app | UART, the long shifter |
| [sv_dff.sv](sv_dff.sv) | Verilator or Icarus, not this app | Same reset flop as blink, company spelling |

After you Step a sheet, open **From this RTL to signoff** and ask the ten questions. Do not skip from a pretty wave to a pretend GDS.
