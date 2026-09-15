#!/usr/bin/env python3
"""Stamp WHY/CLK/FAIL/DEBUG on every example and write levels/Lxx/ANSWERS.md."""
from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / "levels"

LEVEL_ESSAY = {
    1: """## Clock story
There is **no clock**. `assign` / `always @(*)` recompute whenever an input changes.
Icarus still has time (`#1` in the TB) only so the simulator can print two vectors.
Wafer: poke ALU/GPIO inputs; `y` updates in the combinational settle (same Step).

## Why this RTL
Gates are the truth table. We use `assign` because synthesis should become AND/OR/XOR cells, not flops.
Muxes are `sel ? d1 : d0` (or AND-OR) so a single wire is driven — never two `assign`s to the same net.

## How they fail
- Drive `X` (uninitialized `reg` in a TB) → `y` is `X`. `==` is 0 if either side is X; use `===` to test X.
- Width mismatch: `1'd1` on an 8-bit net is fine (zero-extend); truncating a sum drops carry — look at L02 adders.
- Combo loop (`assign a = ~a`) hangs Icarus / Wafer settle; Verilator `UNOPTFLAT`.
- Glitch: mux select and data change together; no flop to wait. Fine in these TBs, lethal if that net is a clock.
- Tri-state `1'bz`: FPGA will not give you a real Z on a LUT; Icarus will. Don't paste Z-drivers into Wafer expecting silicon.

## Debug
GTKWave: add `a,b,y`. If `y` is Z, a port is undriven. Wafer: ALU lab, watch `y` after Elaborate (combo settles immediately).
""",
    2: """## Clock story
Still **no clock** unless you paste an adder into a clocked pipeline (L03). Carry ripples in zero time here.
A 16-bit `+` is one combo cloud: all bits of `sum` appear together after settle.

## Why this RTL
Wider ops are the same Boolean idea as L01 with more bits. ALU `case(op)` is a mux of operations — Wafer's ALU lab.
`{cout,sum} = a+b` is the way to **keep** the extra bit; `sum = a+b` wraps.

## How they fail
- Overflow: unsigned 8-bit `255+1=0` with no `cout` sampled.
- Signed compare using unsigned `>` (MSB is magnitude, not sign).
- Multiply `4x4→8` is OK; `8x8` into 8 bits truncates. TPU PEs (L09) keep a wider psum on purpose.
- Barrel shift by `sh>=WIDTH` is 0 in Verilog; easy to miss in a TB.
- `always @(*)` with missing `default` infers a latch (`y` remembers). Verilator warns; FPGA gets a latch.

## Debug
Print `{cout,sum}` not just `sum`. In Wafer ALU, `z` is the zero flag — if you expected 0x00 and `z=0`, wrap/trunc happened.
""",
    3: """## Clock story
**Everything useful happens on posedge clk.** NBA: `q <= d` means the value you see *after* the edge is the `d` from *before* the edge.
TB clock is `#5` toggle (period 10). Wafer **Step** = one period. **Reset** must be high for ≥1 posedge.

```
rst=1  posedge → q=0
rst=0, d=1  next posedge → q=1
```

## Why this RTL
A flop is the only legal memory in sync digital design. Counters are flops + combo `+1`. Shift registers are flops with a tap.
Enable (`if (en) q<=d`) is a **clock enable**, not a gated clock — Q holds when `en=0`.

## How they fail
- Never reset: `q` is `X`; adding `X+1` is `X` forever (Icarus). Wafer inits some nets 0 — don't rely on that for silicon.
- Blocking `q = d` inside posedge: later lines in the same block see new `q` (sim OK-looking, synth is still a flop of old D — mismatch).
- Sampling `q` on the same posedge you launched `d` in the TB: race. Use `@(negedge clk)` as our TBs do.
- Async vs sync reset: this level is **sync**. Pulse `rst` between edges and it is ignored.
- Shift direction: UART RX is usually right-shift into MSB; our SIPO comment says so. Reverse the concat and the byte is bit-reversed.
- PWM: `cnt < duty` unsigned. `duty=0` → pin always 0.

## Debug
Wave `clk, rst, d, q` together. Confirm `q` moves **one edge after** `d`. Wafer blinker: `led` must climb after Reset+Step.
""",
    4: """## Clock story
State register is a flop (`st <= nx` on posedge). Next-state logic is combo.
**Mealy** outputs mix `st` and inputs (same cycle as the last bit).
**Moore** outputs depend only on `st` (hit appears the cycle *after* the pattern completes).

## Why this RTL
FSMs capture protocols (UART, bus, CPU control) that combo cannot. Two-process (state flop + `always @(*)` next) is textbook; one-process (`always @(posedge) case(st)`) is also fine if all outputs registered.

## How they fail
- Missing `default: nx = S0` → latch / illegal state hang.
- Overlapping sequences: detector for `101` seeing `10101` must overlap; a naive “consume and idle” misses the second hit.
- Mealy `hit` is a **glitch-prone** combo pulse. Don't use it as a clock. Register it if it feeds a flop enable.
- Timer FSM: off-by-one (`tmr==4` vs 5 cycles). Traffic light stays in RED one extra tick.
- Handshake: `valid` without `ready` overwrites the skid register; our 1-deep latch drops if you push when `full`.

## Debug
Dump `st` in hex. In Icarus `$display("%t st=%0d hit=%b", $time, st, hit)`. Wafer: add `st` as a probe if you paste a small FSM into blinker (keep `clk,rst`).
""",
    5: """## Clock story
RAM **write** is posedge + `we`. **Read** in these labs is combo `rdata = mem[addr]` (async read, FPGA BRAM is often sync read — different by one cycle).
FIFO pointers/count are flops. Empty/full are combo of `cnt`.

## Why this RTL
Memory is an array of flops or BRAM. CPU register files: 2 combo reads + 1 clocked write (L07).
ROM `assign data = (addr==0)?...` is a mux, no clock — boot vectors.

## How they fail
- Read-before-write vs write-first: same-address write, combo read may show **old** until NBA. TB that checks `rdata` in the write cycle is racy.
- FIFO overflow: `wr && full` is ignored here (data lost). Underflow: `rd && empty` ignored.
- Simultaneous wr+rd: our `cnt` does +1 then -1 as two `if`s — order matters; last assignment to `cnt` wins if both true. **Don't wr and rd the last slot without a designed bypass.**
- Uninitialized `mem` without `initial for` → X on first read (Icarus). Silicon is 0 or random.
- ROM: if `addr` is X, `data` is X. CPU with X PC fetches garbage forever.

## Debug
Dump `addr, we, wdata, rdata, cnt, wptr, rptr`. Check `empty`/`full` one cycle after the pointer move.
""",
    6: """## Clock story
Serial protocols **are** shift registers + FSMs. One lab-clock = one bit (UART examples). Real UART: a baud tick FSM (DIV clocks per bit) strobes the shifter.
Idle line is **1**. Start bit is **0**. Then 8 data LSB first, then stop 1.

## Why this RTL
`sh <= {1'b1, data, 1'b0}` packs stop, payload, start in one NBA. `tx = busy ? sh[0] : 1`. PWM is a counter compared to duty — no analog.

## How they fail
- Sampling `tx` on the same posedge as `start`: still idle 1; start bit is visible **after** that edge (our TB uses negedge).
- `start` while `busy` is dropped (backpressure). Bytes disappear.
- Baud mismatch: if DIV is wrong by 5%, bit 7 samples into stop. CRC/UART both die.
- SPI CPOL/CPHA: this master is a teaching mode-0-ish toggle; sampling `miso` on the wrong edge mirrors the byte.
- CRC poly/init: `crc=0` vs `0xFF` changes the residue. Compare against a known vector (`0x31` → look up CRC-8/SMBUS).
- GPIO MMIO: `we` without waiting a clock leaves `gpio_out` old.

## Debug
GTKWave: `tx` must sit 1, drop 0 for one bit, then LSB…MSB, then 1. Wafer UART lab: `busy` high for 10 clocks. PicoSoC UART pane shows only **printable** strobes.
""",
    7: """## Clock story
A CPU is a flop PC + combo decode + flop RF/mem. One instruction per posedge in these toys (no pipeline).
`pc <= pc+1` is the default fetch. Jumps **replace** that update (one NBA to `pc`).

## Why this RTL
Bitfields `op=ir[15:12]` match Wafer PicoSoC. `case(op)` is the control FSM collapsed into one decoder.
Immediates (`LDI`) are just `rd <= imm`.

## How they fail
- Two NBA writes to `pc` in one cycle: last wins. A jump that also does `pc<=pc+1` after never jumps.
- Wrong slice (`ir[11:8]` vs `[7:4]`) executes ADD on the wrong registers — TB still “runs”.
- Reset leaves `imem` intact (ROM `initial`) but `pc=0`. Forgetting reset: PC is X, `ir` is X, `case` takes default HALT or worse.
- HALT that still increments PC walks off the ROM into 0s (ADD r0,r0,r0).
- IMEM read is combo: changing PC and using `ir` in the **same** cycle uses the **new** PC's instruction in combo decode, but the posedge block used the **old** `op` if `op` is a wire from `imem[pc]`. Classic: decode uses current PC; update PC at end of cycle. If you write `pc<=pc+1` and also `case(imem[pc])` with blocking, you skip instructions.

## Debug
Probe `pc, ir, op, gpio, uart_stb`. Wafer PicoSoC: after HELLO, `pc` loops 15. If UART empty, `uart_stb` never pulsed or char was non-printable.
""",
    8: """## Clock story
A bus cycle is: master presents `addr/data/we` **before** posedge; slave flop captures on the edge.
Wishbone classic: `stb/cyc/ack` (we simplified to `we`). AXI-Lite: `valid` must hold until `ready`.

## Why this RTL
Address decode is combo one-hot (`sel = 1<<addr[7:6]`). Slaves are just enabled flops.
Arbiters remember `last` so two masters don't starve.

## How they fail
- `we=1` but `addr` not equal to the map → silent drop. CPU thinks it stored.
- Decoder overlap: two slaves `sel` both 1 → two drivers if you `assign` the read mux wrong.
- AXI: pulse `awvalid` for one cycle while `awready=0` → lost address. Must **hold** valid.
- Deadlock: master waits for `ack` that the slave only asserts when `stb` stays — if you drop `we` same cycle, no capture.
- RR arbiter: if `g0` is combo of `r0` and `last`, a 1-cycle request can be starved if the formula prefers the other — dump `g0,g1,last`.

## Debug
Wave `addr, data, we, gpio`. Wafer Wishbone lab: after Run, `gpio` nonzero. If 0, `we` never coincided with `addr==0` at a posedge.
""",
    9: """## Clock story
TPU PE: **cycle 1** `load_w` captures weight; **cycle 2+** `psum_out <= psum_in + a*wreg`, `a_out<=a` (activation hops east, psum south).
CDC 2FF: async pin is valid at `sync` only after **two** posedges. Reset sync: assert async, deassert synced.

## Why this RTL
Weight-stationary: weights sit in the PE, activations stream. Matches tiny-tpu / Google TPU diagram at 1-PE scale.
`signed` multiply needs a wide psum or you wrap (looks like random garbage on MNIST).

## How they fail
- MAC on the **load** cycle: our `else if (load_w)` skips MAC that cycle on purpose. Expect `psum=0` the load edge.
- Unsigned `*` on signed `-1` (8'hFF) treats it as 255.
- 2×2 teaching wrapper computes `a_i * w_ij` **without** the neighbor psum add — not a full systolic; don't expect C=A*B until you chain `psum_in`.
- Clock AND-gate: if `en` falls while `clk=1`, `gclk` gets a runt pulse → extra flop clocks. **This example exists to show the hazard.**
- Reset synchronizer: releasing `rst_n` and using logic the same cycle is still reset (`ff1` old). Wait 2 clocks.
- ReLU on unsigned types: `x<0` is never true.

## Debug
Icarus/Verilator only for `signed` files (`WAFER: no`). Dump `load_w, wreg, a, psum_out`. After load+one compute, `psum` must equal `a*w`.
""",
    10: """## Clock story
Parameterized tiles still flop on posedge. Cache tag write is clocked; **hit** is combo of `valid[idx] && tag==tg` (same cycle as addr, using *old* tag until NBA).
Mini SoC: each ROM step is one posedge; UART strobe is 1-cycle.

## Why this RTL
`parameter WIDTH` is how real SV IP is reused. RV32I ALU is the combo heart of PicoRV32/Wally.
Cache and scoreboard are the first “CPU microarch” extras.

## How they fail
- Instantiating `#(.WIDTH(16))` while the TB drives `[7:0]` connects the rest as X/Z.
- Cache false hit: `valid` stuck 1 after reset miss; we clear `valid` on rst — skip rst and you match leftover tags.
- Set and clr scoreboard same cycle: both `if`s run; **clr last** would clear. Order is a spec bug if undocumented.
- Mini SoC: `uart_stb` is a pulse; sampling it only on posedge in a slow TB misses it unless you `$display` inside that cycle or use `@(posedge uart_stb)`.
- Assertions (when you add them): `assert property (@(posedge clk) we |-> !$isunknown(addr))` fires on X addr — that's the failure, not the assert.

## Debug
`verilator --lint-only -Wall` on these files. For the SoC stub, wait 5 clocks then check `gpio==0xA5` and that `uart_char` was `0x41` when `uart_stb` rose.
""",
}


def classify(level: int, title: str, rel: str, wafer: str, has_clk: bool) -> dict:
    t = (title + " " + rel).lower()
    why = clk = fail = debug = ""

    if level == 1:
        why = "Combinational gate/mux/adder bit: `assign` is a continuous Boolean, synthesized to LUT/gate, not a flop."
        clk = "No clock. `y` tracks inputs in the same timestep (Icarus #1 delay is only TB spacing; Wafer combo settle)."
        fail = "X in → X out; two drivers on `y`; expecting `y` to hold after inputs change; mux select glitch if used as a clock."
        debug = "Truth-table two vectors. Wafer ALU lab. GTKWave: a,b,y should be simultaneous."
        if "mux" in t:
            why = "Mux is a closed Boolean (`sel?d1:d0` or AND-OR) so exactly one data path drives `y`."
            fail = "Both d0 and d1 changing with sel → intermediate glitch. `sel=X` makes `y=X`."
        elif "decoder" in t or "one-hot" in t:
            why = "Decoder is a shifted one-hot; mutually exclusive outputs."
            fail = "If `a` is X, `y` is X (not 'all zero'). Enable=0 must force all 0."
        elif "adder" in t or "full add" in t or "half add" in t:
            why = "Sum/carry split the + operator so you can cascade (ripple)."
            fail = "Dropping `cout` hides overflow. `{cout,sum}=a+b+cin` is 2 bits from three 1-bit adds."
        elif "tri-state" in t or "1'bz" in t or "z " in t:
            why = "Z models a bus release in Icarus; FPGAs replace this with a mux."
            fail = "Wafer/FPGA: Z becomes 0 or X. Multiple non-Z drivers fight (X)."
        elif "parity" in t or "xor" in t:
            fail = "Reduction `^d` is XOR of bits; even vs odd parity is `^` vs `~^`. Off-by-one on width."
        elif "gray" in t:
            why = "Gray code changes one bit per step — safe for CDC pointers (L05/L09)."
            fail = "Wrong prefix-XOR when converting gray→bin (must chain from MSB)."
    elif level == 2:
        why = "Wider combo datapath: same `assign` idea as L01, extra bits for ALU/flags."
        clk = "No clock. All bits of the result appear after combo settle. Do not pipeline unless you add L03 flops."
        fail = "Wrap vs carry: `y=a+b` drops the extra bit. Signed `>` on unsigned nets. Missing `default` in ALU case → latch."
        debug = "Check `{cout,y}` and zero flag. Wafer ALU: a=0x12,b=0x34,op=0 → y=0x46."
        if "alu" in t:
            why = "ALU is a mux of operations selected by `op` — matches Wafer ALU lab and CPU execute stage."
            fail = "Unlisted `op` falls to `default` (often pass-a). Zero flag must use the **result**, not inputs."
        elif "multipl" in t or "mac" in t:
            why = "Combo `*` unrolls to an array of adders. TPU PEs (L09) register this."
            fail = "Product width is a_w+b_w; stuffing into `a`'s width truncates (looks like overflow)."
        elif "saturat" in t:
            fail = "Must test the carry-out of the wide sum; comparing the wrapped 8-bit value to 255 is too late."
        elif "ripple" in t:
            why = "Explicit carry chain shows why STA cares about `a[0]→cout` delay; still zero-delay in Icarus."
            fail = "Miswired `c1` into the wrong bit. TB that only checks `s` misses a stuck carry."
    elif level == 3:
        why = "Sequential storage: posedge flop with NBA so all bits sample together."
        clk = "q updates on rising `clk` only. Hold `rst` for ≥1 posedge. Sample outputs on negedge to avoid TB races. Wafer Step = 1 period."
        fail = "No reset → X forever. Blocking `=` in posedge → sim/synth mismatch. Gating the clock instead of using `en`."
        debug = "Wave clk,rst,d,q. q must move one edge after d. Wafer blinker: led increments after Reset."
        if "enable" in t or "en," in t:
            fail = "When `en=0`, q must HOLD (not clear). Forgetting `else if (en)` makes a free-running flop."
        elif "t flip" in t or "t-ff" in t or "t flop" in t:
            fail = "`t=0` must hold; `t=1` toggles **once per edge**. Two toggles/cycle means combo loop on q."
        elif "shift" in t or "sipo" in t or "piso" in t:
            why = "Shift register = flops with neighbor taps. UART/SPI are this plus a bit counter."
            fail = "Concat order `{q[6:0],din}` vs `{din,q[7:1]}` bit-reverses the byte."
        elif "counter" in t or "blink" in t or "mod-10" in t or "pwm" in t:
            fail = "Off-by-one wrap (`==9` vs `==10`). PWM `cnt<duty` is unsigned; duty=0 is always-low, not always-high."
        elif "synchron" in t or "2ff" in t or "two-ff" in t:
            why = "Two flops in series: metastability of the first is (hopefully) resolved before the second samples."
            clk = "Output `sync` is `async_in` delayed **two** posedges. Never use `async_in` as a clock enable."
            fail = "One FF only. Sampling a multi-bit bus with 2FF per bit (skew). Checking `sync` after one edge."
    elif level == 4:
        why = "FSM = state flop + combo next/output. Encodes time as a discrete `st`."
        clk = "State changes on posedge. Mealy outputs can toggle combinationally with `din`; Moore outputs wait a full cycle."
        fail = "Missing default (latch/illegal state). Overlap bugs in sequence detect. Using Mealy `hit` as a clock."
        debug = "Dump `st` every posedge. Count clocks in timer FSMs. Wafer: keep clk/rst ports if you paste it."
        if "mealy" in t or "101" in t:
            fail = "Hit is `(st==S2)&&din` — if you register `din` first, you turn it into Moore (late by 1)."
        elif "moore" in t:
            fail = "Hit is a state: it rises the cycle AFTER the last bit. TBs that expect same-cycle fail."
        elif "handshake" in t or "valid" in t:
            fail = "Push when full overwrites or drops (ours drops by `ready_i=~full`). Simultaneous valid&ready both sides must be 1."
        elif "baud" in t or "tick" in t:
            fail = "Off-by-one DIV: tick every DIV vs DIV-1. UART framing dies first on bit 7."
        elif "traffic" in t:
            fail = "Timer reset on state change; if you increment in the same cycle you switch, the first state is short."
    elif level == 5:
        why = "Memory is an array; write is clocked; these reads are combo (async). FIFO adds pointer flops."
        clk = "Write lands at posedge when `we`. Combo `rdata` may still show OLD data in the write cycle until NBA."
        fail = "Overflow/underflow ignored (silent). Uninitialized mem → X. wr&&rd same cycle `cnt` order. ROM with X addr."
        debug = "Wave we,addr,wdata,rdata,cnt. After write, check rdata on the NEXT negedge."
        if "fifo" in t:
            fail = "full=8 still accepting (we ignore wr). Empty read returns stale `mem[rptr]`. Don't use rdata when empty."
        elif "rom" in t:
            clk = "No clock on ROM. Data is a mux of constants. CPU PC flop chooses the row."
            fail = "X PC → X fetch. Wrong reset vector (not addr 0)."
        elif "register file" in t or "rf" in t:
            fail = "Write to `wa` while reading `ra1==wa`: combo read may be old this cycle (bypass needed in real CPUs)."
        elif "stack" in t:
            fail = "Pop empty / push full. TOS is `mem[sp-1]` — after push, rdata is new TOS only after NBA."
    elif level == 6:
        why = "Serial IO = shifter + bit index FSM. GPIO/PWM are flops. CRC is an LFSR flop."
        clk = "One bit per posedge in the UART lab (baud=clk). `tx` of the start bit is visible AFTER the start posedge. Idle=1."
        fail = "start while busy dropped. Sampling tx on the launch edge (still 1). Baud DIV error. SPI wrong edge. CRC init."
        debug = "GTKWave tx: 1 then 0 (start) then data LSB-first then 1. Wafer UART: busy for 10 clocks."
        if "uart" in t:
            fail = "LSB-first vs MSB-first. Stop bit not 1 → framing error on a real UART. Non-printable bytes hidden in Wafer UART pane."
        elif "spi" in t:
            fail = "CPOL/CPHA: toggling sclk every sysclk and sampling on the wrong half reverses or duplicates bits. `go` while busy."
        elif "pwm" in t:
            fail = "duty compared unsigned. Wrap of cnt is 2^n; duty=2^n never stays high 100% if cnt is n bits (max duty=2^n-1)."
        elif "crc" in t:
            fail = "Wrong poly/init/xorout vs the standard you compare to. Processing bit-reverse of the byte."
        elif "gpio" in t:
            fail = "`we` must be 1 at posedge. CPU store that is combo for 0 time in a TB without a clocked we misses the pad."
    elif level == 7:
        why = "CPU = PC flop + combo decode of IR + RF/ALU/mem. One instr / posedge in these toys."
        clk = "Fetch IR from imem[pc] (combo). Execute on posedge. PC NBA at end of that cycle. Reset PC=0, keep ROM."
        fail = "Double-write PC (jump then +1). Wrong bitfields. HALT still incrementing. X PC. Decode using NEW pc same cycle (skipped instr)."
        debug = "Probe pc, ir, op, gpio, uart_stb. Wafer PicoSoC: HELLO then pc loops at 15."
        if "decode" in t or "ir[" in t:
            clk = "No clock: pure slices. Wrong if the ISA diagram and the slices disagree."
            fail = "I-type imm is [7:0] overlapping rs/rt — using rt instead of imm on LDI."
        elif "pc" in t and "cpu" not in t:
            fail = "load and +1 both true: last NBA wins. Must `if(load) pc<=tgt else pc<=pc+1`."
    elif level == 8:
        why = "SoC glue: combo address decode + clocked slave registers. Bus is just those ports at a posedge."
        clk = "Master must hold addr/data/we through the slave's capturing posedge. AXI valid held until ready."
        fail = "Addr not in map (silent). Pulse valid for 1 cycle while ready=0. Two slaves one address. Arbiter starve."
        debug = "Wave addr,we,data,gpio. Wafer Wishbone: gpio becomes nonzero after Run."
        if "axi" in t:
            fail = "AW handshake: if you drop awvalid when awready=0 the addr is lost. Deadlock if slave never returns ready."
        elif "arbit" in t:
            fail = "Grant is combo: changing r0/r1 the same cycle as last updates can glitch g0. Register grants for silicon."
        elif "decode" in t:
            clk = "Combo. sel bits are a function of addr the same instant."
            fail = "Using addr[1:0] instead of [7:6] maps every slave on top of each other."
    elif level == 9:
        why = "TPU PE registers a weight and MACs on later cycles; ASIC hygiene (2FF, reset sync, ICG) is about time, not Boolean function."
        clk = "load_w cycle: capture w, skip MAC. Next posedges: psum_out<=psum_in+a*wreg (1-cycle MAC latency). CDC: 2 posedges."
        fail = "MAC during load (old/new w). Unsigned* on signed data. Clock AND glitch. Using sync after 1 FF. psum width wrap."
        debug = "Icarus/Verilator (`WAFER: no` for signed). After load+1 compute, psum must equal a*w. Dump load_w,wreg,a,psum."
        if "relu" in t:
            clk = "Combo. No clock."
            fail = "Unsigned compare `x<0` is always false. Need `signed`."
        elif "clock-gate" in t or "icg" in t or "gclk" in t:
            fail = "THIS MODULE IS THE BUG PATTERN: `clk&en` glitches when en falls while clk=1. Silicon uses a latch-AND cell."
        elif "reset sync" in t or "rst_n" in t:
            fail = "Deassert to valid logic is 2 clocks later. Treating rst_n_sync as async assert is OK; using it as combo reset in FPGA is not async."
        elif "quant" in t:
            fail = ">>>4 then sat: test ±overflow, not only a mid-range vector."
        elif "2x2" in t or "systolic" in t:
            fail = "Teaching 2×2 here does a_i*w_ij, not full neighbor psum chain. C=A×B needs the PE's psum_in hooked to the north PE."
    else:
        why = "Parameterized / CPU-adjacent tiles: still flops + combo, but WIDTH and microarch state (tags, busy bits) add new failure modes."
        clk = "Posedge for state (cache valid, scoreboard, SoC ROM stepper). Combo for hit/ALU y."
        fail = "WIDTH mismatch vs TB. Cache false hit without rst. set+clr same cycle order. Missing uart_stb pulse sample."
        debug = "`verilator --lint-only -Wall`. SoC stub: 5 clocks → gpio=0xA5, uart_char=0x41 on stb."
        if "cache" in t:
            fail = "idx=addr[1:0] collision: second write evicts first. Checking hit in the write cycle may be 0 until NBA sets valid."
        elif "scoreboard" in t:
            fail = "set and clr same idx: last assignment wins. Document the priority or use if/else."
        elif "rv32" in t or "alu" in t:
            clk = "Combo ALU. No clock. SLT must be unsigned vs signed per ISA — this toy uses unsigned < ."
            fail = "op default passes a, hiding a bad decode. 32-bit TB must not drive only [7:0]."
        elif "soc" in t or "uart" in t:
            fail = "uart_stb is 1 cycle; miss it if you only sample at the end. pc stuck in default HALT if rst skipped."

    if wafer == "no":
        debug += " Not for Wafer (SV/signed/async rst or no matching lab)."

    if not has_clk and "No clock" not in clk and "Combo" not in clk and level in (1, 2):
        clk = "No clock. Outputs follow inputs in the same timestep."

    return {"why": why, "clk": clk, "fail": fail, "debug": debug}


def parse_header(text: str) -> dict:
    def grab(key):
        m = re.search(rf"^// {key}:\s*(.*)$", text, re.M)
        return m.group(1).strip() if m else ""

    title = ""
    m = re.search(r"^// L(\d+)-ex(\d+)\s+(.*)$", text, re.M)
    if m:
        title = m.group(3).strip()
    return {
        "title": title,
        "i": grab("I"),
        "o": grab("O"),
        "rel": grab("REL"),
        "run": grab("RUN"),
        "wafer": grab("WAFER"),
    }


def stamp_file(path: Path, level: int) -> dict:
    text = path.read_text()
    meta = parse_header(text)
    has_clk = bool(re.search(r"\bclk\b", text.split("endmodule")[0]))
    ans = classify(level, meta["title"], meta["rel"], meta["wafer"] or "alu", has_clk)

    # strip previous annotation if re-run
    text = re.sub(r"^// (WHY|CLK|FAIL|DEBUG):.*\n", "", text, flags=re.M)

    block = (
        f"// WHY: {ans['why']}\n"
        f"// CLK: {ans['clk']}\n"
        f"// FAIL: {ans['fail']}\n"
        f"// DEBUG: {ans['debug']}\n"
    )
    # insert after WAFER line (or RUN if no WAFER)
    if re.search(r"^// WAFER:", text, re.M):
        text = re.sub(r"(^// WAFER:.*\n)", r"\1" + block, text, count=1, flags=re.M)
    else:
        text = re.sub(r"(^// RUN:.*\n)", r"\1" + block, text, count=1, flags=re.M)
    path.write_text(text)
    meta.update(ans)
    meta["id"] = path.stem
    return meta


def write_answers(level: int, rows: list[dict]) -> None:
    essay = LEVEL_ESSAY[level]
    lines = [
        f"# Level {level:02d} — answers, clock, failure analysis",
        "",
        "Companion to the RTL in `rtl/`. Each `exNNN.v` header also has WHY / CLK / FAIL / DEBUG.",
        "",
        essay,
        "## Every example",
        "",
        "| Ex | Title | Clock | Why (short) | How it fails |",
        "|---|---|---|---|---|",
    ]
    for r in rows:
        title = r["title"].replace("|", "/")
        clk = r["clk"].replace("|", "/")
        why = r["why"].replace("|", "/")
        fail = r["fail"].replace("|", "/")
        lines.append(f"| `{r['id']}` | {title} | {clk} | {why} | {fail} |")
    lines.append("")
    lines.append("Master chapter: [clock-and-failure.md](../../tools/clock-and-failure.md).")
    lines.append("")
    (ROOT / f"L{level:02d}" / "ANSWERS.md").write_text("\n".join(lines))

    # also point from README if not already
    readme = ROOT / f"L{level:02d}" / "README.md"
    t = readme.read_text()
    if "ANSWERS.md" not in t:
        t = t.replace(
            "**I/O law:**",
            f"**Answers:** [ANSWERS.md](ANSWERS.md) (why this RTL, clock, when it fails).\n\n**I/O law:**",
            1,
        )
        readme.write_text(t)


def main() -> None:
    for level in range(1, 11):
        rtl = ROOT / f"L{level:02d}" / "rtl"
        rows = []
        for p in sorted(rtl.glob("ex*.v")):
            rows.append(stamp_file(p, level))
        write_answers(level, rows)
        print(f"L{level:02d} {len(rows)}")


if __name__ == "__main__":
    main()
