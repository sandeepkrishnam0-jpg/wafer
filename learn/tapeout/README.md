# Tape-out path: from Wafer examples to a real chip

**Separate section** of the learn guide. Use the L01–L10 RTL as *blocks*. This folder is how you **assemble a project**, simulate it on **Icarus / Verilator / Wafer**, and push it through a **VLSI pipeline** that is the same shape NVIDIA and Google use — only the PDK, $$, and staff count change.

| Doc | What it is |
|---|---|
| [01-nodes-2026.md](01-nodes-2026.md) | What nm chips are in production **now** (Sep 2026), beginner vs NVIDIA/Google |
| [02-nvidia-google.md](02-nvidia-google.md) | How a GPU/TPU actually gets taped out |
| [03-open-beginner-flow.md](03-open-beginner-flow.md) | OpenLane / OpenROAD / TinyTapeout — the path you can run |
| [04-pipeline.md](04-pipeline.md) | **One pipeline applied to all 100 projects** (spec → GDS) |
| [05-nodes-and-rtl.md](05-nodes-and-rtl.md) | Why the *same Verilog* can target 130 nm or 2 nm — and what does **not** port |
| [06-from-examples.md](06-from-examples.md) | **How to use L01–L10 examples to build a chip**, three worked products |
| [PROJECTS.md](PROJECTS.md) | Catalog of **100 projects** (beginner → SoC/TPU) |
| [projects/Pxxx/](projects/) | RTL + testbench + SDC + OpenLane JSON + failure notes per project |
| [openlane/](openlane/) | How to point LibreLane/TinyTapeout at a project |
| [NPTEL VLSI PD notes](../nptel-iitkgp-vlsi-pd/README.md) | IIT Kharagpur 64-lecture companion (algorithms behind OpenLane) |

**Truth in advertising:** this repo does **not** contain TSMC N2/N3 PDKs, Synopsys Fusion Compiler, or a CoWoS deck. Those are NDA. What *is* here is the **RTL + TB + a node-agnostic flow checklist**. Physical GDS for a student is SKY130 / IHP 130 nm / GF180 via TinyTapeout or OpenLane.

---

## How to use the examples to build a real project

Long form: **[06-from-examples.md](06-from-examples.md)**. Short form:

1. Pick a **project** in [PROJECTS.md](PROJECTS.md) (start **P001–P020**, harden **P100** first).
2. The DUT is either copied from `learn/levels/…` or the local `rtl.v` (same subset as Wafer when `WAFER:` is not `no`).
3. **Prove function** before any layout:
   - Helper: `learn/tapeout/scripts/run_project.sh P001 icarus`
   - Verilator: `run_project.sh P001 verilator`
   - Lint: `run_project.sh P001 lint`
   - Wafer: paste `rtl.v` into the lab named in the project README (no TB module).
4. Only then run the [pipeline](04-pipeline.md): SDC → Yosys → OpenLane/OpenROAD → DRC/LVS → GDS.
5. Read **FAIL** in the project README *and* the stage-by-stage failure column in the pipeline. Silicon bugs are usually “passed sim, failed STA/DRC.”

Beginner chip: **TinyTapeout tile** (~160×100 µm, ~1k gates, `clk`/`rst`/a few IOs) on **130 nm**. That is a real tape-out. It is not a 2 nm GPU.

## Current nanometer landscape (Sep 2026)

- **Beginner / this repo:** SkyWater **130 nm** (SKY130), IHP **~130 nm**, GF **180 nm**. Open PDKs. TinyTapeout.
- **Volume leading-edge:** TSMC **N2** (GAA) in HVM since ~4Q 2025; **N2P** ramping (MediaTek Dimensity 9600 Pro announced on this node). **N3/N3P** still the AI/GPU workhorse.
- **Next:** TSMC **A16** (nanosheet + Super Power Rail) process-ready; product volume weighted to 2027. Intel **18A**. NVIDIA later-gen bookings discussed on A16; packaging (**CoWoS**) remains the choke.
- **You do not get those PDKs here.** Same RTL, different liberty. See [01-nodes-2026.md](01-nodes-2026.md).
