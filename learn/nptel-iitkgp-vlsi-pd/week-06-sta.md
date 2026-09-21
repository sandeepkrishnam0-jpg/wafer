# Week 6 — Static timing analysis and timing closure

**Lectures:** L32–L36 Time closure · L37 Timing-driven placement

This is the week that connects the CAD course to every `sdc.tcl` in
`learn/tapeout/projects/`. If a chip is wrong in simulation you debug
RTL; if it is wrong at 50 MHz on the tester you debug **slack**.

---

## STA versus simulation

| | Dynamic (Wafer / Icarus / VCS) | Static (OpenSTA / PrimeTime) |
|---|---|---|
| Input | vectors | none (except SDC) |
| What it proves | “these tests passed” | “every path meets \(T\)” |
| X / Z | yes | abstracted as 0/1 delay arcs |
| False paths | can never fire | must be *declared* or they pollute |
| Speed | linear in cycles × gates | linear in graph size, once |

STA builds a **timing graph**: pin → delay arc → pin, with min/max
delays from Liberty, then wire delay from SPEF (or estimated RC).

---

## Arrival, required, slack

For a rising/falling edge at pin \(p\):

\[
\mathrm{AAT}(p)=\max_{q\to p}\bigl(\mathrm{AAT}(q)+d(q\to p)\bigr)
\]

\[
\mathrm{RAT}(p)=\min_{p\to r}\bigl(\mathrm{RAT}(r)-d(p\to r)\bigr)
\]

\[
\mathrm{slack}(p)=\mathrm{RAT}(p)-\mathrm{AAT}(p)
\]

- slack \(> 0\): margin
- slack \(= 0\): critical
- slack \(< 0\): **violation** (the path is the critical path if it has
  the most negative slack)

Forward AAT from clock-arrival + \(t_{co}\) at launch flops.
Backward RAT from capture clock-arrival − \(t_{su}\) (setup) or
\(+t_h\) (hold).

---

## Setup and hold, with skew

Launch flop \(L\), capture flop \(C\), combo cloud in between.

**Setup** (data must be stable *before* the next capture edge):

\[
T \ge t_{co}+t_{pd,\max}+t_{su}+t_{skew} \quad\text{with}\quad
t_{skew}=lat_C-lat_L \text{ in the *late-capture* sense, signs as lectured}
\]

The course writes the conservative form

\[
T \ge \Delta_{\max}+t_{su}+t_{skew}
\]

**Hold** (data must not overwrite the capture flop *this* edge):

\[
\Delta_{\min} \ge t_h + t_{skew}
\]

Hold does **not** contain \(T\). Slowing the clock never fixes hold.
You add delay (buffers, detours) on the short path, or reduce skew.

**CLK:** Wafer has \(\Delta=0\), \(t_{su}=t_h=0\), skew \(=0\). Every
in-browser pass is a *functional* pass, not a timing pass. That is why
the tape-out README says “passed sim, failed STA”.

---

## False paths, multi-cycle, exceptions

A **false path** is structurally present in the timing graph but cannot
propagate a transition under any input (e.g. mutually exclusive mux
arms, an FSM arc that the encoding makes unreachable). STA will still
flag it unless SDC says

```tcl
set_false_path -from A -to B
set_multicycle_path 2 -setup -from launch_reg -to capture_reg
```

**FAIL:** declaring a *real* path false to “clean” the report. Silicon
does not read SDC.

---

## Timing closure

The loop of weeks 6–7:

```
STA
  negative setup?  →  place closer / size up / buffer / retime / steal skew
  negative hold?   →  insert delay / hold buffers / tighten CTS
  slew / cap limit →  buffer, upsize
re-extract RC, STA again
until WNS ≥ 0 and TNS ≈ 0 at every corner
```

- **WNS** worst negative slack (the worst path)
- **TNS** total negative slack (sum of all violating endpoints)
- **Corners:** PVT (process/voltage/temp) + RC (max C, min C). Setup is
  usually slow corner; hold is fast corner. You must close **both**.

---

## L37 — Timing-driven placement

HPWL placement does not see \(T\). Timing-driven placement (TDP):

- net weights \(\propto 1/\mathrm{slack}\) (or path-based weights)
- or a delay penalty in the cost
- re-place, re-STA, repeat

Critical cells migrate toward each other; non-critical cells make room.
Over-weighting one path just creates a new critical path (the
whack-a-mole of physical synthesis).

**WAFER:** every project ships

```tcl
create_clock -name clk -period 20 [get_ports clk]   ;# 50 MHz, TT-friendly
set_input_delay  2 -clock clk [all_inputs]
set_output_delay 2 -clock clk [all_outputs]
```

20 ns is generous on SKY130 for P001–P020 and tight for a 32-bit combo
ALU. Drop the period until OpenSTA reports WNS and you are doing this
week for real.

Projects: any sequential DUT. P041 ICG breaks STA if the tool thinks
`gclk` is a generated clock you never declared.

## Exam-style

1. Define AAT, RAT, slack. Draw a 3-gate path and compute them given
   delays.
2. Why does hold not depend on the period?
3. Give one legitimate false path and one illegitimate `set_false_path`.
4. What is WNS vs TNS? Which one do you watch first?
5. How does TDP change the placement cost function?
