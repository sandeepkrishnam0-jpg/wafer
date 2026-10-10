# Chapters 1–3 — Introduction, MOS transistor, CMOS process

## 1. What a chip is

A digital CMOS chip is a sea of **complementary** switches. For every function:

- nMOS pulls the output **down** when its gate is high
- pMOS pulls the output **up** when its gate is low
- In a static CMOS gate, the output is never driven both ways at DC, and never left floating in a legal input combination

The smallest gate is the **inverter**: pMOS from VDD to Y, nMOS from Y to GND, gates tied to A. Logic: \(Y=\overline{A}\).

**Problem:** [C01-001](rtl/C01-001.v) inverter, [C01-002](rtl/C01-002.v) restoring buffer (two inversions).

**FAIL:** a pass transistor (nMOS alone) passes a weak 1. Static CMOS restores. Wafer’s `assign` is the restored logic view, not the weak-1 view.

## 2. MOS transistor, the part RTL hides

An nMOS is on when \(V_{GS} > V_t\). Current in saturation is roughly

\[
I_{ds} \propto \frac{W}{L}(V_{GS}-V_t)^2
\]

(long-channel textbook form; short-channel current is closer to linear in \(V_{GS}-V_t\)).

| Knob | Effect |
|---|---|
| Wider \(W\) | more current, more gate cap |
| Longer \(L\) | less current, less leakage |
| Lower \(V_t\) | faster, leakier |
| Lower \(V_{DD}\) | much less dynamic energy, less current |

**Mobility:** electrons (nMOS) move faster than holes (pMOS). A pMOS is drawn about **2× wider** than the nMOS it should match, so rise and fall are balanced. That is why a **NAND** (series n, parallel p) is the preferred 2-input gate: the series devices are the fast nMOS. A NOR puts the slow pMOS in series.

Wafer does not model \(W/L\). When you leave the browser, Liberty does.

## 3. Process, the part DRC enforces

A typical bulk CMOS stack, bottom to top:

1. Wells (n-well for pMOS, p-substrate for nMOS) and a **tap** to the well so the body stays biased
2. Thin oxide + poly (or metal) **gate**
3. Source/drain diffusion
4. Contacts, then metal layers and vias

**λ rules** (Mead–Conway): draw everything in multiples of λ (half the minimum gate length). Real foundries replace λ with a nanometer deck (SKY130, N3, …). The *kinds* of rule stay: width, spacing, enclosure, overlap, antenna.

**FAIL:** a well with no tap can latch up. OpenLane inserts tap cells; deleting them is not a cleanup.

**Sketch (inverter, not a layout):**

```
VDD ── pMOS ── Y ── nMOS ── GND
         │            │
         └──── A ─────┘
```

Next: delay of that stack, [02-delay-power.md](02-delay-power.md).
