# How NVIDIA and Google tape out (and how that maps to you)

Neither company publishes their internal deck. Public shape of the job is consistent across [SemiAnalysis EDA primer](https://newsletter.semianalysis.com/p/the-eda-primer-from-rtl-to-silicon), foundry roadmaps, and GPU/TPU papers.

## NVIDIA (GPU / DPU)

1. **Arch** — CUDA/PTX, SM, tensor core, HBM stack. Like our L09 PE × thousands, plus a CPU/GSP.
2. **RTL** — SystemVerilog, huge hierarchy, lint (Verilator-class + VC Spyglass).
3. **Verification** — UVM, formal, emulation. Months of this. Our `tb.v` is the *idea* of a unit test, not the farm.
4. **Timing/power** — Fusion Compiler / Innovus, multi-mode multi-corner, UPF.
5. **Foundry** — TSMC. Blackwell-class on mature N4P; Rubin-class discussed on N3P; later A16 bookings. Arizona wafers still **package in Taiwan (CoWoS)** as of 2026.
6. **Package** — CoWoS: two compute dies + HBM. This step has been *tighter than 3 nm wafers*.
7. **Bring-up** — ATE, then CUDA tests on DGX.

**Failure modes they worry about that also show up in P001:** reset X, CDC, hold on a scan flop, IR drop on a clock mesh, ECC on SRAM. Scale differs; the *category* does not.

## Google (TPU / Tensor / Axion)

1. **Arch** — systolic MXU (our L09 PE is the 1-cell cartoon), vector, HBM, ICI links.
2. **RTL + chisel/SV** — same digital flow.
3. **Foundry** — TSMC N5/N3 class for recent TPU generations (press-level; treat as approximate). Some TPU packaging work has also involved MediaTek as a partner on CoWoS-class capacity.
4. **Board** — TPU pod, not a TinyTapeout PCB.

**Your P059 2×2 systolic is the pedagogy.** A TPU MXU is that PE on a grid with weight-stationary dataflow, quantization, and a host RISC core — P057–P061.

## Side-by-side tools

| Stage | NVIDIA / Google (typical) | You (this repo) |
|---|---|---|
| Unit sim | VCS + UVM | Icarus `tb.v` |
| Lint / fast sim | Verilator in CI | Verilator `--lint-only` / `--binary` |
| Interactive NBA | — | **Wafer** |
| Synth | Design Compiler / Fusion | **Yosys** |
| P&R | Innovus / Fusion | **OpenROAD / OpenLane** |
| STA | PrimeTime | **OpenSTA** |
| DRC/LVS | Calibre | **Magic + Netgen** |
| GDS | Signoff GDS | Magic/KLayout stream-out |
| Shuttle | TSMC N3 tape-in | TinyTapeout / ChipFoundry / wafer.space |

Same **state machine of a chip**. Different **PDK and money**.
