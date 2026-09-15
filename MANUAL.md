# Wafer user manual

How to use the Open Verilog SoC Lab. For clone / `npm install` / `npm run dev`, see **[INSTALL.md](INSTALL.md)**.

Wafer is a **browser RTL lab**. It is inspired by the open-source EDA stack — Icarus Verilog’s event queue ([IEEE 1364 simulation](https://steveicarus.github.io/iverilog/usage/simulation.html)), Yosys hierarchy flatten, GTKWave-style dumps, and Clifford Wolf’s [PicoSoC](https://github.com/YosysHQ/picorv32/tree/master/picosoc) — but it does **not** run `iverilog`, `vvp`, `verilator`, or `gtkwave`. Those remain the tools for full chip testbenches.

---

## 1. What you are looking at

On desktop the window is four panes (drag the splits):

| Pane | Job |
|---|---|
| **RTL editor** | Verilog source. Syntax colored. Ctrl/⌘+Enter elaborates. |
| **Die** | Floorplan of the current lab. Click a net to add it to waves. |
| **Waves** | GTKWave-style traces (1-bit as levels, buses as hex). |
| **Probe** | Inputs, UART terminal, IMEM disassembly (PicoSoC), net list. |

On a phone, use the **RTL / Die / Waves / Probe** tabs.

Header buttons pick a lab. The toolbar under that is the *transport*:

| Control | What it does |
|---|---|
| **Elaborate** | Parse + flatten + boot. Runs the lab’s default number of cycles. |
| **Reset** | Pulse `rst` (two cycles), clear UART, keep the compiled design. |
| **Step** | One clock period (neg edge, then posedge + NBA + combo settle). |
| **Run** | 64 more cycles (or until `$finish`). |
| **Stop** | Halt Run. |
| **?** | In-app help. |

Status on the right: cycle count, time in ns, error count, `$finish` if the sim stopped.

### Keyboard

| Key | Action |
|---|---|
| Ctrl/⌘ + Enter | Elaborate |
| `.` or F10 | Step (not while typing in the editor) |
| Space or F5 | Run / Stop |
| Esc | Stop + close help |

---

## 2. A first session (PicoSoC)

1. Open Wafer. **PicoSoC** is the default lab.
2. After boot you should already see **`HELLO`** in **Probe → UART**. That is the boot ROM talking: `LDI` a character, `UART` it, repeat, then a newline.
3. **Die** should show `gpio_out` incrementing (the ROM then `OUT`s a counter in a loop).
4. **Waves** has `clk`, `rst`, `pc_vis`, `gpio_out`, `uart_stb`, `uart_char`.
5. Click **Reset**, then **Step** a few times. Watch `pc_vis` walk 0 → 1 → 2… and UART strobe on the UART ops.
6. Open **Probe**. IMEM lists the 16-bit instructions at the current PC.

If UART is empty, press **Elaborate** again. A red banner under the editor means a parse/elaborate error (line:column).

---

## 3. Labs

Pick a lab in the header. Each replaces the editor buffer, die, probes, and default run length.

### PicoSoC

Tiny 8-bit core + 32×16 IMEM + 16×8 RF + 64×8 DMEM + GPIO + UART. Wishbone-flavoured map: RAM at `0x00–0x3F`, I/O via dedicated ops (not a full Wishbone cycle).

**ISA** (16-bit word):

```
[15:12] op   [11:8] rd   [7:4] rs   [3:0] rt/imm
I-type (LDI / JMP / JZ) uses [7:0] as imm.
```

| op | Mnemonic | Meaning |
|---|---|---|
| 0 | ADD | `rd = rs + rt` |
| 1 | SUB | `rd = rs - rt` |
| 2 | AND | `rd = rs & rt` |
| 3 | OR | `rd = rs \| rt` |
| 4 | XOR | `rd = rs ^ rt` |
| 5 | SHL | `rd = rs << 1` |
| 6 | SHR | `rd = rs >> 1` |
| 7 | LDI | `rd = imm` |
| 8 | LD | `rd = dmem[rs]` |
| 9 | ST | `dmem[rs] = rt` |
| A | JZ | if `rd == 0` then `pc = imm` |
| B | JMP | `pc = imm` |
| C | OUT | `gpio_out = rd` |
| D | UART | pulse `uart_stb`, `uart_char = rd` |
| E | IN | `rd = gpio_in` |
| F | HALT | freeze |

Boot ROM (hex in `imem[]`):

```
7148 D100   LDI r1,'H'  UART r1
7145 D100   LDI r1,'E'  UART r1
714C D100   LDI r1,'L'  UART r1
D100        UART r1     (second L)
714F D100   LDI r1,'O'  UART r1
710A D100   LDI r1,'\n' UART r1
72A5 C200   LDI r2,0xA5 OUT r2
7300 7101   LDI r3,0    LDI r1,1
0331 C300   ADD r3,r3,r1 OUT r3
B00F        JMP 15      (loop the increment)
```

This is **inspired by** [YosysHQ PicoSoC](https://github.com/YosysHQ/picorv32/tree/master/picosoc) (PicoRV32 + SPI flash + UART on iCE40). It is **not** PicoRV32: 8-bit, custom 16-bit ISA, no RISC-V toolchain.

### Wishbone SoC

A clocked master writes a GPIO slave over `addr` / `data` / `we`. Use it to see hierarchy: parent nets and child instance ports settle before the next posedge.

### UART TX

8N1 shifter, one bit per lab clock. Probe **start** and **data**, then Step. `tx` drops for the start bit; `busy` holds for 10 clocks (start + 8 data + stop).

### ALU datapath

Combinational `always @(*)`. Poke `op`, `a`, `b` in Probe — settle is zero-delay (Icarus active region, no `#` delay).

| op | Y |
|---|---|
| 0 | A + B |
| 1 | A − B |
| 2 | A & B |
| 3 | A \| B |
| 4 | A ^ B |
| 5 | ~A |
| 6 | A << 1 |
| 7 | A |

`z` is 1 when `y == 0`.

### GPIO blinker

Registered 8-bit counter on `led`. The canonical `always @(posedge clk)` NBA example: Reset, then Step and watch the bus climb.

---

## 4. Edit → Elaborate → observe

1. Change the Verilog in the editor (dot on the tab means uncompiled).
2. **Elaborate** (Ctrl/⌘+Enter). Errors show under the gutter (`line:col message`).
3. **Reset** / **Step** / **Run**.
4. Click die pads or Probe nets to dump them.
5. UART harvests printable ASCII (`0x20–0x7E`) plus newline when `uart_stb` fires.

The engine **auto-clocks** a top-level `clk` (and pulses `rst` / `reset` / `rst_n` on reset). You do **not** write `always #10 clk = ~clk` or `$dumpfile` / `$dumpvars`. That is Icarus testbench style; Wafer’s harness is the testbench.

---

## 5. How the simulator thinks

Same *shape* as Icarus / IEEE 1364, not Verilator:

1. Combo (`assign`, `always @(*)`) settles until quiet (cap 8 000 iterations; combo loops abort).
2. Clock 0 → 1 is a **posedge**. Sequential `always @(posedge clk)` runs.
3. **NBA** (`<=`) updates after the block, last-write-wins per target (Icarus-like).
4. Combo settles again so hierarchical port maps see the new regs.
5. Time advances; waves sample.

Blocking `=` writes immediately. Mix `=` and `<=` in one `always @(posedge clk)` only if you know NBA vs blocking races — same warning as any event-driven sim.

**4-state:** X/Z exist and propagate. Uninit regs start X; wires start 0.

**Caps (lab safety):** `for` and `repeat` stop at 100 000 iterations; `forever` is ignored; console keeps 400 lines; waves keep ~2 000 samples.

Verilator, by contrast, is a **cycle-accurate C++ compiler** for synthesizable RTL ([Verilator language support](https://github.com/verilator/verilator/blob/master/docs/guide/languages.rst)). Use it for lint + fast long runs. Wafer will not replace `verilator --binary`.

Classic Icarus flow for comparison ([Icarus simulation docs](https://steveicarus.github.io/iverilog/usage/simulation.html), [GTKWave dump](https://learncocotb.com/docs/cocotb-tutorial/3-icarus-gtkwave-quickstart)):

```bash
iverilog -o sim tb.v dut.v
vvp sim
gtkwave dump.vcd
```

Wafer’s equivalent is: paste DUT → Elaborate → Step/Run → Waves pane.

---

## 6. Verilog subset

**Accepted**

- `module` / `endmodule`, ANSI port lists
- `input` `output` `inout`, `wire` `reg` `integer`, memories `reg [7:0] ram [0:63]`
- `parameter` / `localparam`
- `assign`, `always @(*)`, `always @(posedge clk)`, `negedge`, `initial`
- `begin`/`end`, `if`/`else`, `case`/`casex`/`casez`, `for`, `repeat`
- Blocking `=` and NBA `<=`
- Concat `{a,b}`, replicate, bit/part select, `+ - * / % & | ^ ~ << >> == != < > && || ?: `
- `$display` `$write` `$strobe` `$monitor` `$finish` `$stop` `$time`

**Not accepted (use Icarus/Verilator)**

- SystemVerilog (`always_ff`, `logic`, interfaces, packages, `++`)
- `generate`, `` `timescale ``, `` `include ``, macros beyond a line
- `$dumpfile` / `$dumpvars` / `$system` / DPI-C
- `#delay` as a timed event (`#n` in `initial` is a no-op so ROM load still runs)
- `forever` loops, fork/join, tasks/functions, specify/SDF
- Tri-state buses as real silicon Z-resolution beyond 4-state bits

Top module: first module, or the lab’s `top` name (`picocore`, `soc`, `uart_tx`, `alu`, `blink`). Name your DUT that, or switch labs.

---

## 7. Probe, die, waves

- **Inputs** — 1-bit toggles or hex fields, masked to the bus width. Applied as `poke` before the next cycle.
- **UART** — text only; non-printable bytes become `.`.
- **IMEM · PC** (PicoSoC) — hex word + disassembly; current PC highlighted.
- **Die** — blocks (CPU, IMEM, DMEM, GPIO, UART, ALU). Live hex on the pins. Click to probe.
- **Waves** — 1-bit traces as a rail; buses as hex. Scroll horizontally with the dump.

---

## 8. Write your own RTL

Minimal blinker:

```verilog
module blink (
  input clk,
  input rst,
  output reg [7:0] led
);
  always @(posedge clk) begin
    if (rst) led <= 8'd0;
    else     led <= led + 8'd1;
  end
endmodule
```

1. Choose **GPIO blinker** so the top name is `blink`.
2. Replace the buffer (or keep it and tweak).
3. Elaborate. Step until `led` is non-zero.
4. Click `led` on the die if it is not already probed.

For a combo block, use the **ALU** lab and `always @(*)`. For UART, keep ports `start`, `data`, `tx`, `busy` so Probe drivers still match — or they simply won’t poke.

---

## 9. What success looks like

| Lab | After Elaborate / short Run |
|---|---|
| PicoSoC | UART `HELLO`, `gpio_out` climbing |
| Wishbone | `gpio` non-zero |
| UART TX | poke start=1 one cycle → `busy=1`, `tx=0` (start bit) |
| ALU | `a=0x12`, `b=0x34`, `op=0` → `y=0x46`, `z=0` |
| Blinker | `led` ≥ 4 after a handful of clocks |

`npm test` checks all of the above plus HTML escaping in the editor overlay.

---

## 10. Limits vs a real SoC tape-out

Wafer is a **lab**, not a chip:

- No MMU, no RISC-V, no SPI flash, no FPGA bitstream
- UART/GPIO are wide-open MMIO
- Combo loops and huge `repeat` are aborted so the tab stays alive
- Editor overlay escapes `<>&"` so RTL is not treated as HTML

For synthesis and board bring-up, use Yosys + nextpnr (as PicoSoC’s [Makefile](https://github.com/YosysHQ/picorv32/blob/master/picosoc/Makefile) does with `yosys` / `iverilog` / `vvp`). For fast regression, use Verilator. For IEEE event-driven testbenches, use Icarus + GTKWave. Use Wafer to *see* a small SoC’s clocks, NBA, and UART in one page.

## License

MIT — [LICENSE](LICENSE).
