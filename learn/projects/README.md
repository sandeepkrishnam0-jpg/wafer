# Mini-projects (simple → hard)

Full labs you can type yourself. Each lists **inputs, outputs, and the relation**, then which tool to run.

Use level examples as parts. Icarus first. Verilator when it lints. Wafer when the subset fits.

**Next:** the full tape-out path (100 projects, SDC, OpenLane, NVIDIA/Google mapping) is in [`../tapeout/`](../tapeout/README.md). Harden **P100** there as a first GDS.

---

## P1 — Blink LED (easy, L03)

**I:** `clk`, `rst`  
**O:** `led[7:0]`  
**REL:** `led <= led + 1` every posedge after reset. Bit `led[n]` toggles every 2^n clocks.

1. Copy `levels/L03/rtl/ex004.v` (up counter).
2. Icarus: `./scripts/run_icarus.sh levels/L03/rtl/ex004.v`
3. Wafer: GPIO blinker lab, Elaborate, Step until `led >= 4`.

FPGA next step (not in this repo): constrain `led[0]` to a pin, synthesize with Yosys/nextpnr.

---

## P2 — ALU + flags (easy-medium, L02)

**I:** `op[2:0]`, `a[7:0]`, `b[7:0]`  
**O:** `y[7:0]`, `z`  
**REL:** `y` is the op (add/sub/and/or/xor/not/shl); `z=(y==0)`.

Wafer **ALU** lab. Poke `a=0x12`, `b=0x34`, `op=0` → `y=0x46`.

Icarus: `levels/L02` ALU examples (`ex` with “ALU8”).

---

## P3 — UART TX “HELLO” (medium, L06)

**I:** `clk`, `rst`, `start`, `data[7:0]`  
**O:** `tx`, `busy`  
**REL:** `start` loads `{1, data, 0}` (stop, byte, start bit). Each clock shifts one bit. `tx` is LSB of the shifter while `busy`.

Wafer **UART TX** lab. Icarus: `levels/L06/rtl/ex001.v` then inspect `tx` in GTKWave (`$dumpvars` — add to TB if you want a VCD).

To print HELLO: five transactions `0x48 0x45 0x4C 0x4C 0x4F`. PicoSoC lab already does that in software on the tiny core.

---

## P4 — FIFO between CPU and UART (medium, L05–L06)

**I:** write port (`wr`,`wdata`), read port (`rd`)  
**O:** `rdata`, `empty`, `full`  
**REL:** bytes appear on `rdata` in order; `full` after 8 writes without reads.

Compose L05 sync FIFO + L06 UART: CPU writes bytes into FIFO; a small FSM pops when UART `!busy` and pulses `start`.

---

## P5 — Wishbone GPIO SoC (medium-hard, L08)

**I:** `clk`, `rst`, `we`, `addr`, `data`  
**O:** `gpio[7:0]`  
**REL:** store to `addr==0` updates pads. Wafer **Wishbone** lab.

Decoder (L08 address decoder) can fan out to RAM + GPIO + UART.

---

## P6 — Pico-like core prints `A` (hard, L07 / L10)

**I:** `clk`, `rst`  
**O:** `gpio`, `uart_char`, `uart_stb`  
**REL:** ROM instructions move immediates to a register, UART op pulses `uart_stb`, OUT writes GPIO.

Wafer **PicoSoC** is the full `HELLO` version. `levels/L07` tiny 3-instruction CPU and `L10` SoC stub are the written-out form.

ISA cheat sheet: [MANUAL.md](../../MANUAL.md) §3.

---

## P7 — 2×2 TPU PE array (hard, L09)

**I:** weights `w_ij`, activations `a_i`, `load_w`  
**O:** `c_ij = a_i * w_ij` (teaching; a real systolic adds psums across hops)  
**REL:** load weights one cycle; next cycle MACs. Activation would stream east, psum south.

Icarus/Verilator only (`WAFER: no` for signed/TPU files if they use `signed`). See [tiny-tpu](https://github.com/tiny-tpu-v2/tiny-tpu) for a larger SV array.

---

## P8 — FPGA/ASIC hygiene pack (expert, L09)

Wire together:

- reset synchronizer
- 2FF CDC
- ICG (clock AND, teaching)
- sync FIFO across domains (two clocks — Icarus `#delay` two clocks; Verilator `--timing`)

None of these change the *function* of an ALU; they make it **survivable in silicon**.

---

## P9 — Direct-mapped cache + CPU (expert, L10)

**I:** `addr`, `we`, `wdata`  
**O:** `hit`, `rdata`  
**REL:** index = low bits; tag = high bits; hit if valid && tag match.

Feed the L07 CPU load/store through this cache stub.

---

## P10 — Mini SoC CI (expert)

One Makefile that:

```bash
iverilog -g2012 -DSIM -o soc.vvp rtl/cpu.v rtl/uart.v rtl/gpio.v tb.v && vvp soc.vvp
verilator --lint-only -Wall rtl/*.v
verilator --binary -j 0 -DSIM --top-module tb --timing rtl/*.v
```

Pass criteria: UART byte `0x41` ('A') and GPIO `0xA5`. That is the same contract as Wafer PicoSoC, run on the desktop tools.
