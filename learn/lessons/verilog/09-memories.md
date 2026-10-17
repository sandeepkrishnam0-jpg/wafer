# Verilog 9 — Mailboxes

`reg [7:0] mem [0:63]` is 64 mailboxes, each holding 0 to 255. Six address bits pick 64 rows because 2^6 is 64. `we` decides whether this clock stores the write data.

PicoSoC already has three memories: `imem` (program), `dmem` (data), and `rf` (registers). Reset, Step, watch `pc_vis`. The instruction there is `ir_vis`. That is a small SoC. Do not edit the ROM table.

`initial` fills that ROM so this lab can boot and print. Say both truths. The simulator runs `initial`. Synthesis throws it away. A real chip needs a ROM, a bootloader, or a RAM you fill from pins. The Lint page will tell you this. Believe it before you imagine the program is metal.
