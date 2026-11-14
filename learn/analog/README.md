# Analog lab notes

Original notes for the **Analog** workspace. Ten levels, easiest first.

These pages are **not** Hans Camenzind’s *Designing Analog Chips* (2005). That book is copyrighted and forbids republication. Use the author’s own edition if you want his text and figures. The equations here are the public ones: Shockley, Ohm, Early, the long-channel square law, a two-pole phase sketch, and Pelgrom.

| Level | What you set | What “done” means |
|---|---|---|
| 1 Diode law | current, Is, n, T | Vd within 20 mV of 0.70 V |
| 2 Ohm and the rail | V, R | 1 mA from 1.8 V |
| 3 BJT and Early | Ib | 100 µA at Vce = 1 V |
| 4 MOS square law | W/L | 100 µA at 200 mV overdrive |
| 5 Inverter trip | Wp/Wn | trip within 30 mV of mid-rail |
| 6 Current mirror | ratio and Vds | 20 µA copied to 80 µA |
| 7 Diff pair | Rd | gain of 20 |
| 8 OTA and GBW | gm and fp2 | 10 MHz into 1 pF, PM 60–75° |
| 9 Bandgap | K | less than 4 mV from 0 °C to 80 °C |
| 10 Matching | W and L | σ(Vt) ≤ 0.5 mV, then RTL |

## Your own block

Labs → **Scratch** is a counter. Replace it. Elaborate, Step, then the flow bar through GDS. **Pack** downloads a zip: `rtl.v`, netlist, DEF, timing, `design.gds`, and these notes. The GDS is a teaching stream, not a foundry file.

The long form of each derivation is [textbook.md](textbook.md). The app generates that file from the same source as the bench. Short names (BJT, MOS, OTA, GBW, PM, Vt, RTL, DEF, GDS) are spelled out at the end of that file and in [the lesson list](../lessons/00-abbreviations.md).
