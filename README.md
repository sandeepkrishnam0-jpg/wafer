# Wafer

Open Verilog SoC Lab — an event-driven RTL simulator that runs entirely in the browser.

Wafer elaborates a Verilog-2001 subset, then steps an Icarus / IEEE 1364-style event queue: combinational settle, posedge processes, non-blocking assignments, `$display`, `$finish`. Hierarchy flatten is Yosys-flavoured. The wave dump is GTKWave-style. Labs include a PicoSoC-inspired 8-bit core, a Wishbone-style fabric, UART TX, an ALU datapath, and a GPIO blinker.

## Labs

| Lab | What it shows |
|---|---|
| PicoSoC | Tiny 8-bit RISC, IMEM/DMEM, GPIO, UART — boot ROM prints `HELLO` |
| Wishbone SoC | Master + GPIO slave on addr/data/we |
| UART TX | 8N1 shifter with start/data poke |
| ALU datapath | Combinational unit, zero-delay settle |
| GPIO blinker | Registered LED counter |

Edit the RTL, **Elaborate**, then **Step** / **Run**. Click a net on the die to add it to the dump.

## Supported subset

`module`, ANSI ports, `wire` / `reg` / `integer`, memories, `assign`, `always @(*)` and `posedge`, `initial`, `if`/`else`, `case`, `for`, blocking and NBA, concat, part-select, `$display` / `$finish`.

## Run locally

```bash
npm install
npm run dev
```

Then open the printed URL. `npm test` runs the simulator suite (parser, NBA, PicoSoC `HELLO`, Wishbone, UART, ALU, blinker). `npm run typecheck` and `npm run build` are also available.

## Stack

TanStack Start, React 19, Vite, Tailwind v4, Zustand. The simulator itself is TypeScript with no native toolchain.

## License

MIT
