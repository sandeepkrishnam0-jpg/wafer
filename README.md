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

Edit the RTL, **Elaborate**, then **Step** / **Run**. Click a net on the die to add it to the dump. Click a wave to scrub the cursor. The bar under the toolbar is the chip flow: Spec, RTL, Sim, Lint, SDC, Synth, Place-and-route, GDS. **Sim is the real event queue.** The later stages parse your Verilog and draw a teaching netlist, a placement sketch, and a text GDS-like download. They are not Yosys, OpenROAD, or a foundry file.

**Analog** is a separate bench: ten levels from the diode law to Pelgrom matching, each with a derivation, a curve, and a number you have to hit. The notes are original. They are not a copy of *Designing Analog Chips*. **Scratch** in Labs is an empty counter you replace with your own Verilog. **Pack** downloads `rtl.v`, a structural netlist, DEF, a timing note, a teaching `design.gds`, and the analog readings. **[learn/analog/](learn/analog/README.md)** is the same text in the repo.

**[MANUAL.md](MANUAL.md)** is the full user guide (UI, keyboard, each lab, PicoSoC ISA, Verilog subset, vs Icarus/Verilator). **[INSTALL.md](INSTALL.md)** is clone and `npm install`. **[learn/](learn/README.md)** is a textbook: Icarus, Verilator, Wafer, plus 10 levels × 100 RTL examples (HDL → SoC / CPU / TPU / FPGA / ASIC). **[learn/lessons/](learn/lessons/README.md)** is the Verilog, SystemVerilog, and HDL-coding course, spoken so a beginner can follow the same examples through to signoff. The five built-in labs are unchanged; the lessons point at them. **Forge** in the app is a separate ten-step teaching terminal (netlist through GDS). It invents timing, utilization, and DRC reports so you can practice a fix. It does not replace the simulator and it is not a foundry tool.



## Supported subset

`module`, ANSI ports, `wire` / `reg` / `integer`, memories, `assign`, `always @(*)` and `posedge`, `initial`, `if`/`else`, `case`, `for`, blocking and NBA, concat, part-select, `$display` / `$finish`. Learn → **Path** also accepts a teaching SystemVerilog slice: `logic`, `always_ff`, `always_comb`, and a one-line `enum`. Those words are lowered onto this same queue. `interface`, `package`, and `assert` are explained and refused. Learn → **Desk** grades a FIFO, a round-robin arbiter, a valid/ready slice, a two-flop synchronizer, a Gray counter, a beat check, a registered sum, a clock enable, a register file, a direct-mapped cache, and a two-stage pipe. Same queue. Not UVM, not PrimeTime, not a foundry file. The flow bar's **Synth / P&R / GDS** stages lower simple `assign` and clocked assigns into gates, place them, maze-route with Lee's algorithm, print unit-delay slack, and download a structural netlist, DEF, and a binary GDSII. A core with memories falls back to a 4-bit adder so the pictures stay honest.

## Install locally

**[INSTALL.md](INSTALL.md)** is the full guide (Node 22, clone, `npm install`, run, test, troubleshooting).

```bash
git clone https://github.com/sandeepkrishnam0-jpg/wafer.git
cd wafer
npm install
npm run dev
```

Open the URL printed in the terminal (default `http://localhost:8080`).

```bash
npm test          # simulator suite
npm run typecheck
npm run build
```

## Stack

TanStack Start, React 19, Vite, Tailwind v4, Zustand. The simulator itself is TypeScript with no native toolchain.

## License

MIT
