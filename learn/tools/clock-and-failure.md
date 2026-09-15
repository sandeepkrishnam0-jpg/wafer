# Clock, reasons, and failure analysis

This chapter is the **answer key** for every example in `learn/levels`.  
Each RTL file also carries four extra header lines: `WHY`, `CLK`, `FAIL`, `DEBUG`. Per-level write-ups: `levels/Lxx/ANSWERS.md`.

Hardware does not “return a value.” It **samples** or **continuously drives**. Failures are almost always one of: wrong time, wrong width, uninitialized `X`, or a handshake you skipped.

---

## 1. Two kinds of RTL (why the code looks that way)

| Style | Verilog | Why we write it | When `O` is valid |
|---|---|---|---|
| Combinational | `assign` / `always @(*)` | No memory. Output *is* a Boolean of the inputs. | Same timestep (Icarus delta cycle; Wafer settle loop) |
| Sequential | `always @(posedge clk)` + `<=` | Need history: counters, FSMs, UART shifters, CPU PC | **After** the rising edge, NBA region |

**Reason for NBA (`<=`)** in clocked blocks: every flop in the block samples the *old* `q` together, then all update. If you use blocking `=` in a posedge block, later statements see the new value — a sim/synth mismatch (Icarus vs FPGA).

**Reason for `assign` on combo:** it is always on. There is no “call.” Changing `a` *is* changing `y`.

---

## 2. What the clock actually does

```
        ________          ________
clk ___|        |________|        |____
       ^ posedge         ^ posedge
       |                 |
       sample D, then    sample again
       NBA: Q <= D
```

- **Period** in our TBs: `#5 clk = ~clk` → 10 time units (Icarus). Wafer’s **Step** is one full period (neg then pos).
- **Setup:** `d` must be stable *before* posedge. If you change `d` in the same delta as the edge, you race.
- **Hold:** `d` must stay stable a hair *after* the edge. TB rule: poke inputs on **negedge** or `#1` after posedge, never on the edge itself.
- **Reset:** our labs use **synchronous** `if (rst) q<=0` unless the header says async (`negedge rst_n`). Sync reset needs at least one posedge with `rst=1` or `q` stays `X`.

### Clock failure classes

| Symptom | Cause | Fix |
|---|---|---|
| `q` is `X` forever | Never reset, or `rst` released before first posedge | Hold `rst` through ≥1 posedge |
| `q` lags by an extra cycle | You sampled `q` on the same posedge you launched `d` | Sample on negedge, or `#1` after posedge |
| `q` toggles twice per “cycle” | You used `always @*` on a counter, or clocked combo | Use posedge + NBA |
| Gated clock glitches | `assign gclk = clk & en` while `en` falls with `clk=1` | Latch-AND ICG; these labs teach the hazard, not silicon ICG |
| Two clocks, garbage | CDC without 2FF / async FIFO | L09 synchronizer; never sample a gray/bus with 1 FF |

Verilator **does not** model intra-cycle delays. If Icarus shows a glitch Verilator misses, trust Icarus for events; trust Verilator for “will synth do this?”

---

## 3. Failure analysis method (use on every example)

1. **Write the contract** — the `REL:` line. If silicon would not do that, the RTL is the bug.
2. **Classify** combo vs sequential. Combo cannot “remember” a start pulse.
3. **Draw one clock** if sequential: mark reset, the posedge that must capture, the posedge where you look at `O`.
4. **Drive knowns.** `X` in → `X` out. Unwritten RAM reads `X` in Icarus (0 in our `initial` loops).
5. **Check width.** `a[3:0] + b[3:0]` is 4 bits (wrap) unless you concatenate a carry.
6. **Check enable/handshake.** FIFO write while `full`, UART `start` while `busy`, AXI `valid` without `ready`.
7. **Check tool subset.** Wafer: no `signed`, no `always @ (posedge or negedge)`, no `#delay` in DUT. Verilator: lint `UNOPTFLAT` combo loops. Icarus: `$fatal` needs `-g2012`.

### Debug map

| Tool | How you see the failure |
|---|---|
| Icarus | `$display` / `$fatal`; `$dumpvars` → GTKWave |
| Verilator | `--lint-only`; `--trace` FST; assertion |
| Wafer | Step, die pin, waves, UART pane; red parse banner |

---

## 4. Pattern cheat-sheet (all 10 levels)

**L01–L02 combo.** Fails if you expect a clock. Glitches on mux select. `==` vs `===` (X matching). Unsigned `>` on “negative” vectors.

**L03 flops.** Fails without reset; T-flop without `t=1`; shift direction (`{q[6:0],din}` vs `{din,q[7:1]}`); PWM compare uses *unsigned* `cnt < duty`.

**L04 FSM.** Mealy `hit` is combo of state **and** `din` (same cycle as last bit). Moore `hit` is a state (one cycle later). Missing `default` latches inferred. Overlapping 1011 vs 101.

**L05 mem.** Write/read same address: we model **write-first** via combo `rdata=mem[addr]` after NBA (Icarus: old until NBA). FIFO `cnt` must not +1 and −1 without care (our TB does one side per cycle). ROM is combo — no clock, PC must not be X.

**L06 serial.** UART: idle `tx=1`, start bit `0`. If you sample mid-bit off by half a baud, every byte is garbage. SPI mode 0: MOSI change on falling, sample rising. CRC init 0 vs 0xFF.

**L07 CPU.** Decode bitfields wrong → silent wrong op. `pc<=pc+1` in the same case as a jump overwrites the jump if you write PC twice (last NBA wins). HALT must *not* increment PC.

**L08 bus.** Slave ignores writes if `addr` is not exactly the map. Two slaves on one address = wired OR / last writer. AXI: if `awvalid` stays 1 and you drop `awready` forever, deadlock.

**L09 TPU/ASIC.** `load_w` in the same cycle as MAC uses **new or old** weight depending on NBA vs blocking — we load, then MAC next cycle. Signed `8'sd * 8'sd` needs 16-bit psum. Reset sync: deassert is synced; **assert** is async (asymmetric). Clock AND-gate is a **glitch source**.

**L10 SoC.** Parameter `WIDTH` on instance must match TB vectors. Cache: index collision + stale tag → false miss/hit. Scoreboard: `set` and `clr` same `idx` same cycle — last statement wins.

---

## 5. Answers live next to the RTL

Open any `rtl/exNNN.v`:

```
// WHY:  why this construct (assign vs flop vs FSM)
// CLK:  none | posedge sample | N cycles of latency
// FAIL: the usual ways this exact module lies
// DEBUG: what to look at in Icarus / Wafer / Verilator
```

Then `ANSWERS.md` in that level restates every example in a table plus a worked failure for the “title” circuits.
