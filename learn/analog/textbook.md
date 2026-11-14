# Wafer analog lab

These notes are original teaching text for the Analog workspace in Wafer.
They are not a reproduction of Hans Camenzind, *Designing Analog Chips* (2005).
That book is copyrighted. The copyright page forbids republishing any part of it.
If you want his prose and figures, use the edition the author made available.
This lab uses the same public physics: Shockley, Ohm, Early, the long-channel
square law, a two-pole phase estimate, and Pelgrom matching.

Nothing here is SPICE, a PDK, or a foundry signoff.

## How a project goes from a blank file to a download

1. Analog, levels 1 to 10. Each level is a derivation, a curve, and a number you have to hit.
2. Labs, design **Scratch**. Replace the counter with your own Verilog. Elaborate, Step, Run.
3. The flow bar is Spec, RTL, Sim, Lint, SDC, Synth, Place-and-route, GDS.
   Sim is the event queue. Later stages are a teaching mapper: gates, exclusive tracks,
   unit-delay slack, a DEF, and a binary GDSII stream. Not OpenROAD. Not a foundry deck.
4. **Pack** downloads `rtl.v`, the structural netlist, placed and routed DEF, a timing note,
   `design.gds`, and your analog readings.

## Levels

## Level 1 — Diode law

**Aim.** Forward-bias a silicon junction to 0.70 V ± 20 mV. The check uses n = 1 and 27 °C.

### Derivation

- A pn junction in forward bias follows the Shockley equation, I = Is·(exp(Vd / (n·Vt)) − 1).
- Invert it: Vd = n·Vt·ln(I/Is + 1). That is the whole level.
- Vt = kT/q. At 27 °C, T = 300.15 K and Vt is about 25.9 mV. k and q are physical constants, not fit knobs.
- Worked point, not the target: I = 1 µA, Is = 1 fA, n = 1. I/Is = 1e9, ln(1e9) ≈ 20.7, so Vd ≈ 20.7 × 25.9 mV ≈ 0.54 V.
- Ten times more current adds n·Vt·ln(10) ≈ 60 mV when n = 1. That is why a diode is a thermometer and a log amp.
- The target window is 0.68 V to 0.72 V. Raise I, or you will sit on the worked point forever.

### On a real chip

A bandgap core and an ESD diode both use this law, but a foundry Is moves with area and with the corner. Designers sweep SS/FF and −40 °C to 125 °C. They do not tape out a single Is. On a 4 nm SoC the same junction is also a leakage path when it is supposed to be off.

## Level 2 — Ohm and the rail

**Aim.** Draw 1.00 mA ± 5% from a 1.8 V rail. Power is part of the answer, not a side note.

### Derivation

- Ohm: V = I·R, so I = V/R. Power in the resistor is P = V·I = V²/R = I²·R.
- Worked point: 1.0 V across 1.0 kΩ is 1.0 mA and 1.0 mW. Nothing analog has happened yet. This is the budget.
- A 1.8 V rail that must feed 1 mA wants R = V/I = 1.8 / 0.001 = 1.8 kΩ. Then P = 1.8 mW.
- On a chip the resistor is diffusion, poly, or metal. Metal is the power grid. Its R is small and the drop is I·R along the strap.

### On a real chip

A 0.8 V core with a 50 mV IR-drop budget can spend that budget in the package balls before it reaches the cell. Static IR is this equation. Dynamic IR is the same R with a current spike. Signoff tools (RedHawk, Voltus) solve the grid. You still have to know 50 mV / 200 mA is 250 mΩ.

## Level 3 — BJT and Early

**Aim.** Set Ib so Ic is 100 µA ± 8% at Vce = 1 V, with β = 100 and VA = 50 V.

### Derivation

- In forward active, Ic ≈ β·Ib if you ignore the collector slope. β is Ic/Ib, not a constant of nature.
- Early effect: the collector-base depletion eats the base as Vce rises, so Ic grows. Ic = β·Ib·(1 + Vce/VA).
- Worked point: β = 100, Ib = 1 µA, VA = ∞. Ic = 100 µA. With VA = 50 V and Vce = 1 V the same Ib gives Ic = 100·(1 + 1/50) = 102 µA.
- So the Ib that lands on 100 µA is a little under 1 µA. Solve Ib = 100 µA / (β·(1 + Vce/VA)).

### On a real chip

A lateral PNP in an old bipolar flow has a low, wide β. Designers do not bias a mirror with raw β. They degenerate the emitters so the copy ratio is a resistor ratio. On a modern BiCMOS SerDes the NPN is fast and still Early-limited. The VA you use in a hand calc is a guess until the .model says otherwise.

## Level 4 — MOS square law

**Aim.** Size W/L so Id is 100 µA ± 10% at 200 mV overdrive. kp stays 200 µA/V².

### Derivation

- Saturation, long channel, λ = 0: Id = ½·µCox·(W/L)·(Vgs − Vt)².
- Call Vov = Vgs − Vt and kp = µCox. Then Id = ½·kp·(W/L)·Vov².
- Worked point: kp = 200 µA/V², Vov = 0.2 V, W/L = 1. Vov² = 0.04. Id = ½·200·1·0.04 = 4 µA.
- You want 100 µA, which is 25× that current, so W/L = 25 at the same overdrive. gm = 2·Id/Vov = 1 mS at that bias.
- Shorter channels do not follow the square. Velocity saturation makes Id closer to linear in Vov. This level is the hand calc you do before you open the .lib.

### On a real chip

A 180 nm analog bias device is still close to this equation. A 5 nm logic transistor is not. NVIDIA and Intel standard cells are sized by the library, not by a square-law slider. Analog designers on those nodes still start here, then replace kp with a simulated gm/Id.

## Level 5 — Inverter trip

**Aim.** Put the trip point within 30 mV of VDD/2. µn/µp is 2.5. You only get to change Wp/Wn.

### Derivation

- At the trip point both MOSFETs are saturated and |Idn| = |Idp|.
- Set r = sqrt(βn/βp). With equal drawn L, βn/βp = (µn/µp)·(Wn/Wp) = (µn/µp) / (Wp/Wn).
- Vm = (VDD − |Vtp| + Vtn·r) / (1 + r). Here Vtn = |Vtp| = 0.4 V.
- Worked point: r = 1 means βn = βp, so Vm = VDD/2 exactly when the thresholds match.
- µn/µp = 2.5 and Wp/Wn = 1 gives r = sqrt(2.5) ≈ 1.58, and Vm sits low. Make Wp/Wn = µn/µp so r = 1.

### On a real chip

A standard-cell inverter in a 5 nm library is not ratioed this way for analog gain. It is ratioed so the rise and fall times meet the .lib timing arc, and so the cell is DRC-clean. The same equation still tells you why a minimum-P / minimum-N inverter trips below mid-rail, and why a pseudo-NMOS gate is a different animal.

## Level 6 — Current mirror

**Aim.** Copy 20 µA to 80 µA ± 8%. Match Vds or the Early error eats the ratio.

### Derivation

- Two equal saturated MOSFETs with the same Vgs share the same current density. Iout/Iin = (W/L)out / (W/L)ref.
- Channel-length modulation adds a slope, the MOS cousin of Early: I ∝ 1 + Vds/VA.
- Iout = Iin · ratio · (1 + Vds,out/VA) / (1 + Vds,ref/VA).
- Worked point: ratio = 4, both Vds = 0.6 V. The Early terms cancel and Iout = 4·Iin.
- If the output sits at 1.2 V and the diode-connected reference sits at 0.4 V, a VA of 40 V is a several-percent systematic error. Cascode it or live with it.

### On a real chip

A SRAM sense-amp and a SerDes tail share this cell. Matching is not the Early term. σ(ΔVt) goes as 1/sqrt(W·L), so a minimum-length mirror is a random-number generator. Real copies use long L, common-centroid, and dummy fingers. The ratio is drawn. The error is measured at the slow-hot corner.

## Level 7 — Diff pair

**Aim.** Set the gain to 20 V/V ± 15% with the tail at 40 µA and overdrive at 200 mV.

### Derivation

- A MOS diff pair with a tail Itail splits to Id = Itail/2 on each side when Vin is balanced.
- gm of one device is 2·Id/Vov = Itail/Vov. The single-ended gain is Av = gm·Rd.
- Worked point: Itail = 40 µA, Vov = 0.2 V. gm = 40 µA / 0.2 V = 200 µS.
- Av = 20 wants Rd = 20 / 200 µS = 100 kΩ. That resistor drops gm’s friend Id·Rd = 20 µA · 100 kΩ = 2 V. Headroom is the next problem, and this model does not police it.
- Differential gain to a differential load is twice the single-ended gain if both sides are read. This level reports the single-ended |gm·Rd|.

### On a real chip

Input-pair mismatch is the offset of an op-amp and the decision error of a sense amplifier. A 1 mV offset into a gain of 20 is 20 mV at the output, which is a whole LSB of a small ADC. Auto-zero and chopping exist because this gain also gains up the offset. On a GPU PHY the same pair is the front end of a sampler, running from a much smaller Vov.

## Level 8 — OTA and GBW

**Aim.** Hit 10 MHz ± 15% into 1 pF, with phase margin between 60° and 75°.

### Derivation

- A single-stage OTA into a capacitor integrates. The unity-gain frequency is GBW = gm / (2π·CL).
- Worked point: gm = 63 µS, CL = 1 pF. 2π·1 pF ≈ 6.28 pF. GBW ≈ 63e-6 / 6.28e-12 ≈ 10.0 MHz.
- A second pole at fp2 adds phase lag atan(f/fp2) at the unity-gain frequency.
- If the first pole already contributes 90°, phase margin ≈ 90° − atan(GBW/fp2).
- Put fp2 at 3× GBW: atan(1/3) ≈ 18°, so PM ≈ 72°. Closer than 2× and you are under 65° and ringing. Farther and you paid for bandwidth you cannot use.

### On a real chip

Miller compensation moves the dominant pole down and creates a right-half-plane zero that a series nulling resistor has to tame. A 10 MHz GBW op-amp is a student part. A 112 Gb/s SerDes CTLE is the same gm/C sentence at a different frequency, with inductors the square law never mentioned. PrimeTime does not compute this. AC analysis on the extracted netlist does.

## Level 9 — Bandgap

**Aim.** Cancel the tempco. |Vref(80 °C) − Vref(0 °C)| must be under 4 mV.

### Derivation

- Vbe falls about 1.5 mV/°C. This model uses Vbe(T) = 0.70 − 0.0015·(T − 27), T in °C.
- Vt = kT/q rises about +0.085 mV/°C. A gain K in front of Vt can cancel the Vbe slope.
- K ≈ 1.5 / 0.085 ≈ 17.6. Then Vref = Vbe + K·Vt sits near 1.15 V and barely moves from 0 °C to 80 °C.
- Worked point: K = 10 is too small. The Vbe drop still wins and the reference falls as the chip warms up.
- Curvature (T·ln T in the real Vbe) is not in this model. A production bandgap trims K and often adds a second-order term.

### On a real chip

Brokaw’s cell makes K·Vt from ΔVbe of two different current densities, which is PTAT and ratioed by resistors. A 1.2 V bandgap cannot bias a 0.5 V core directly. Sub-1 V references change the topology. Every phone SoC has one of these, trimmed at probe, because an untrimmed 1% reference is a dead battery gauge.

## Level 10 — Matching, then signoff

**Aim.** Size the input pair so σ(Vt) ≤ 0.5 mV. Avt is 5 mV·µm. Then take a real RTL block to GDS.

### Derivation

- Pelgrom: the random Vt mismatch of a pair scales as σ(ΔVt) = Avt / sqrt(W·L). Bigger devices match better. Slowly.
- This bench uses Avt = 5 mV·µm, a teaching number in the neighborhood of an older CMOS node, not a PDK.
- Worked point: W = 1 µm, L = 0.5 µm, area = 0.5 µm², sqrt = 0.707, σ ≈ 7.1 mV. A diff pair will miss by millivolts.
- σ ≤ 0.5 mV wants sqrt(W·L) ≥ 5/0.5 = 10, so W·L ≥ 100 µm². W = 20 µm and L = 5 µm is one legal device. It is also a large capacitor.
- Digital signoff of a counter is a different stack: RTL → event-queue sim → unit-delay STA → routed GDS. Open the scratch counter in Labs and walk Spec through GDS. Download the pack. That file is yours.

### On a real chip

DRC, LVS, and antenna checks are the layout signoff. STA with extracted parasitics is the timing signoff. A matched pair that is electrically correct and DRC-dirty does not tape out. Calibre and Pegasus are the industrial tools. Wafer’s GDS writer dumps teaching polygons for the digital netlist. It will not pass a foundry deck, and it will not extract this analog pair.

## Abbreviations

| Short | Spelled out | What it means here |
|---|---|---|
| RTL | register-transfer level | The Verilog that describes how data moves between registers on a clock. |
| HDL | hardware description language | A language for hardware. Verilog and SystemVerilog are the two used here. |
| SV | SystemVerilog | A later Verilog. Wafer lowers a small slice of it (logic, always_ff, always_comb) onto the same simulator. |
| Sim | simulation | Stepping the design in time to see what the wires do. In Wafer this step is a real event queue. |
| TB | testbench | The Verilog that pokes the design and checks the answers. Paste the design into Wafer, not the testbench. |
| DUT | design under test | The block you are checking. |
| Lint | static source check | A reading of the Verilog for risky patterns, such as a latch you did not mean to build. |
| SDC | Synopsys Design Constraints | The file that names the clock period and the delays at the pins. The name stuck even outside Synopsys tools. |
| Synth | logic synthesis | Turning Verilog into gates. Wafer maps only simple assigns and simple clocked assigns. |
| P&R | place and route | Putting those gates on a grid and drawing a private track for each net. |
| STA | static timing analysis | Checking setup and hold from delays, without simulating every vector. |
| WNS | worst negative slack | The tightest timing margin. Negative means the signal is late for the clock period. |
| GDS | GDSII, Graphic Design System II | The file of rectangles that describes a layout. Wafer writes a teaching stream, not a foundry file. |
| DEF | Design Exchange Format | A text file of where cells sit and how nets are routed. |
| PDK | process design kit | The foundry’s transistor models, rules, and standard cells. This lab does not include one. |
| DRC | design-rule check | A geometry check: widths, spaces, and enclosures against the foundry’s rules. |
| LVS | layout versus schematic | A check that the drawn shapes still match the circuit you meant. |
| DFF | D flip-flop | A one-bit memory. It copies D to Q on the rising clock. |
| MUX | multiplexer | A switch that picks one of several inputs. |
| INV | inverter | A gate that flips 0 and 1. |
| NBA | non-blocking assignment | The <= update inside a clocked always. Every right-hand side is read before any left-hand side changes. |
| CDC | clock-domain crossing | A signal that leaves one clock and enters another. It needs a synchronizer. |
| CTS | clock-tree synthesis | Building the buffered tree that delivers the clock to every flip-flop. |
| FSM | finite state machine | A controller whose next step depends on the step it is in and on the inputs. |
| SoC | system on a chip | A processor, memory, and peripherals on one die. PicoSoC is a tiny teaching version. |
| ALU | arithmetic logic unit | The calculator: add, subtract, and bitwise operations. |
| UART | universal asynchronous receiver-transmitter | A serial port. One wire carries a start bit, the data bits, and a stop bit. |
| GPIO | general-purpose input/output | A pin the program can read or drive as a plain bit. |
| SRAM | static random-access memory | A memory that holds data while power is on, without a refresh. |
| FPGA | field-programmable gate array | A chip whose gates are configured after it is built. |
| ASIC | application-specific integrated circuit | A chip built for one job, as opposed to an FPGA. |
| CMOS | complementary metal-oxide-semiconductor | The usual digital process: a p-type pull-up and an n-type pull-down. |
| MOS | metal-oxide-semiconductor | The field-effect transistor used as a switch or as an analog device. |
| BJT | bipolar junction transistor | A current-controlled transistor. Ic is roughly beta times Ib. |
| Vt | threshold voltage | The gate voltage where a MOS transistor starts to conduct. |
| OTA | operational transconductance amplifier | An amplifier whose output current is gm times the input voltage. |
| GBW | gain-bandwidth product | For a single-pole amplifier, gm divided by 2π times the load capacitance. |
| PM | phase margin | How far the feedback loop is from oscillating when the gain falls to 1. |
