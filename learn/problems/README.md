# Learn — RTL problem track (LeetCode-shaped)

This is the **interview / homework** face of Wafer. Same 10 levels and 1000
examples as `learn/levels/`, but scored like a judge, not a textbook dump.

| In the app | On disk |
|---|---|
| Workspace **Learn** | this folder + `src/lib/learn/` |
| Stub in the editor | `learn/levels/Lxx/rtl/exNNN.v` is the **solution** |
| Submit | Wafer event-queue vs hidden golden (same I/O contract) |
| WHY / CLK / FAIL | problem statement + file header |

Catalog of every in-app problem: [CATALOG.md](CATALOG.md).

## How a problem is judged

1. Parser elaborates **your** module. Name and ports must match the stub
   (`l01_ex001`, …). Compile error = Verilator-style line:col.
2. The **golden** DUT (the repo example, TB stripped) is elaborated too.
3. Both see the same vectors:
   - combinational: zeros, ones, walking-1s, exhaustive if ≤6 input bits,
     then 8 hidden randoms
   - sequential: 2-cycle reset (Wafer harness), then a visible stream and a
     hidden stream; outputs compared after the last cycle
4. Hex of every output port must match. `X` is a fail.

That is the same idea as a Verilator `--binary` TB, without leaving the browser.
Icarus/Verilator still own `#delay` and `$fatal` in `learn/levels`.

## Difficulty

| Band | Levels | Theme |
|---|---|---|
| Easy | L01–L02 | gates, mux, add, ALU flags |
| Medium | L03–L05 | flops, counters, FSM, RAM/FIFO |
| Hard | L06–L08 | UART/SPI, tiny CPU, buses |
| Expert | L09–L10 | TPU PE, CDC, ASIC hygiene |

## Company-shaped workflow (what NVIDIA / OpenROAD actually do)

```
spec (I/O/REL)  →  RTL  →  sim (this judge / Icarus / Verilator)
                         →  lint
                         →  SDC + synth + P&R (Tape-out / OpenLane)
                         →  STA / DRC  →  GDS
```

Learn trains the first three. Tape-out trains the rest. Handbook is the
symptom → cause → fix book when silicon (or the judge) disagrees with you.

## Regenerating the catalog

After editing `learn/levels/**/*.v`:

```
node --experimental-strip-types learn/scripts/generate_learn_catalog.mjs
```

Only DUTs the Wafer subset can elaborate are included (999 of 1000).

Plain-language why, math, inputs, outputs, and a line-by-line solution for every problem: [../plain/README.md](../plain/README.md). The same text is on the Learn page.
