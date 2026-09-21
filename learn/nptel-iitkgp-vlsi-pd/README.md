# NPTEL · IIT Kharagpur · VLSI Physical Design

Companion notes for **NOC: VLSI Physical Design**  
Course ID: [106105161](https://nptel.ac.in/courses/106105161)  
Instructor: **Prof. Indranil Sengupta**, CSE, IIT Kharagpur  
12 weeks · 64 lectures · ~32 hours

These notes are **original study notes** written for the Wafer learn guide.
They are **not** official NPTEL transcripts and do not replace the videos.
Watch the lectures, then use this folder as a quick lookup while you
simulate RTL in Wafer and harden it through [tape-out](../tapeout/README.md).

| Official | Link |
|---|---|
| Course page | [nptel.ac.in/courses/106105161](https://nptel.ac.in/courses/106105161) |
| Syllabus PDF | [archive.nptel.ac.in … 106105161.pdf](https://archive.nptel.ac.in/content/syllabus_pdf/106105161.pdf) |
| Lecture 1 (intro) | [YouTube](https://www.youtube.com/watch?v=lRpt1fCHd8Y) |
| Full lecture set | [YouTube channel](https://www.youtube.com/@vlsiphysicaldesign7798) |

Industry names the course maps onto: Intel, Cadence, Mentor (Siemens EDA), Synopsys, Xilinx/AMD.

Prerequisite the course assumes: combinational + sequential digital design
(the Wafer L01–L04 path).

---

## How these notes are organised

| File | Weeks | Lectures | What you walk away with |
|---|---|---|---|
| [00-how-to-use.md](00-how-to-use.md) | — | — | Study method, map onto Wafer / OpenLane / Pxxx |
| [lectures.md](lectures.md) | 1–12 | L1–L64 | Title of every lecture → notes file |
| [week-01-intro.md](week-01-intro.md) | 1 | L1–L6 | Y-chart, design styles, PD flow |
| [week-02-partition-floorplan-place.md](week-02-partition-floorplan-place.md) | 2 | L7–L14 | KL/FM, slicing floorplan, placement |
| [week-03-grid-global-routing.md](week-03-grid-global-routing.md) | 3 | L15–L19 | Lee, Hadlock, line search, Steiner |
| [week-04-detailed-clock.md](week-04-detailed-clock.md) | 4 | L20–L26 | Channel/switchbox, left-edge, clock issues |
| [week-05-cts-pg.md](week-05-cts-pg.md) | 5 | L27–L31 | H-tree, MMM, DME, power mesh |
| [week-06-sta.md](week-06-sta.md) | 6 | L32–L37 | Slack, setup/hold, false paths, TDP |
| [week-07-physical-synthesis.md](week-07-physical-synthesis.md) | 7 | L38–L42 | Gate sizing, buffers, timing-driven route |
| [week-08-interconnect-drc.md](week-08-interconnect-drc.md) | 8 | L43–L47 | Elmore, λ-DRC, compaction |
| [week-09-testing.md](week-09-testing.md) | 9 | L48–L52 | Stuck-at, bridging, fault sim |
| [week-10-dft-bist.md](week-10-dft-bist.md) | 10 | L53–L57 | ATPG, scan, JTAG, BIST |
| [week-11-12-low-power.md](week-11-12-low-power.md) | 11–12 | L58–L64 | P=αCV²f, gating, DVFS, recap |
| [algorithms.md](algorithms.md) | all | — | Named algorithms, complexity, when to use |
| [exam-cheatsheet.md](exam-cheatsheet.md) | all | — | Formulas + typical NPTEL questions |

Every week file uses the same four tags as the rest of `learn/`:

- **WHY** — why the step exists in a real chip
- **CLK** — what the clock / timing model is doing
- **FAIL** — how this step silently kills silicon
- **WAFER** — which tape-out project or lab to open

---

## The physical design loop (whole course on one page)

```
RTL  ──►  netlist
              │
              ▼
     1. Partition      (cut the netlist into blocks)
     2. Floorplan      (shapes + relative positions of blocks)
     3. Pin assign     (where nets leave a block)
     4. Placement      (cells on the row grid)
     5. Clock tree     (CTS — equalise clk to every flop)
     6. Global route   (which channels a net will use)
     7. Detailed route (actual metal rectangles, vias)
     8. P/G route      (power mesh, IR, electromigration)
              │
              ▼
     STA  →  physical synthesis  →  iterate 5–8 until slack ≥ 0
              │
              ▼
     DRC + LVS + compaction  →  GDS  →  foundry
              │
              ▼
     ATPG / DFT / BIST on the same netlist  (weeks 9–10)
     Low-power edits  (weeks 11–12)  feed back into 1–8
```

OpenLane / the Wafer tape-out path is this loop on SKY130.
NVIDIA/Google run the same loop with Fusion Compiler / Innovus / PrimeTime.
The algorithms in these notes are what those tools *are*.

---

## Suggested watch order with this repo

1. L1–L6, then [tapeout/04-pipeline.md](../tapeout/04-pipeline.md).
2. L7–L14, then place **P100** (heartbeat) conceptually on a TinyTapeout tile.
3. L15–L31 while reading OpenLane CTS / route stages.
4. L32–L42 with any project's `sdc.tcl` (`create_clock -period 20`).
5. L43–L47 with the handbook article *OpenLane DRC*.
6. L48–L57 with **P064** (scan), **P041** (ICG), UART/SoC projects.
7. L58–L64 with **P041** clock gating and the low-power FAIL notes.

Do **not** skip the videos. The notes are a lookup, not a substitute.
