# CMOS VLSI — companion notes (Weste & Harris, 4th edition outline)

These notes follow the **chapter outline** of

> Neil H. E. Weste, David Money Harris, *CMOS VLSI Design: A Circuits and Systems Perspective*, 4th edition, Addison-Wesley, 2010.

They are **original teaching notes** for the Wafer lab. They are **not** the book, not a scan, and not the authors’ problems or figures. Buy or borrow the book for the derivations, stick diagrams, and exercises. Use this folder as a lookup while you write RTL.

| Official book | This folder |
|---|---|
| Device physics, SPICE, layout | Notes only — Wafer does not do SPICE or polygons |
| Combinational, sequential, datapath, arrays, test | Notes **and** in-app code problems `Cxx-nnn` |

Open **Learn → CMOS 4e** in the app. Each problem is a stub. **Submit** checks your module against a hidden golden on the same vectors. **Solution** shows the reference RTL, which also lives in [rtl/](rtl/).

## Chapters

| File | Book chapters | What you should be able to say |
|---|---|---|
| [01-devices-process.md](01-devices-process.md) | 1–3 | Inverter, n/pMOS, λ, wells, why NAND is preferred |
| [02-delay-power.md](02-delay-power.md) | 4–5 | RC delay, logical effort, \(P=\alpha CV^2f\) |
| [03-wires-noise-sim.md](03-wires-noise-sim.md) | 6–8 | Wire RC, noise margins, what SPICE vs RTL sim each prove |
| [04-combo-seq.md](04-combo-seq.md) | 9–10 | Complex gates, flops, enable vs clock gate, CDC |
| [05-datapath-arrays.md](05-datapath-arrays.md) | 11–13 | Add, shift, ALU, ROM/RAM/RF, MAC |
| [06-methodology-test.md](06-methodology-test.md) | 14–15 | Synthesis, STA, scan, parity |
| [PROBLEMS.md](PROBLEMS.md) | — | Id table. Solutions: `rtl/Cxx-nnn.v` |

## How this sits next to NVIDIA / OpenROAD / Verilator

```
device + circuit (this folder, ch 1–8)   SPICE / liberty
        ↓
RTL problems C* and L*                   Wafer judge, Icarus, Verilator
        ↓
methodology (ch 14–15)                   Yosys, OpenSTA, OpenROAD, Magic
        ↓
tape-out projects P001–P100              SKY130, not a copied N2 PDK
```

The book’s logical-effort and power chapters are why a net that passes the judge can still miss a 50 MHz constraint after place-and-route.
