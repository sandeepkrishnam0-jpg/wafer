# Wafer Learn: VLSI/ASIC/HDL Education Module
## Complete Summary & Quick Start Guide

---

## 📚 **What is This?**

**Wafer Learn** is a comprehensive **VLSI/ASIC/HDL education platform** with:
- **1000 RTL examples** across 10 difficulty levels (gates → SoC/TPU)
- **100 tape-out projects** from beginner silicon to advanced chips
- **Three simulators**: Icarus, Verilator, and browser-based Wafer
- **Complete pipeline**: RTL → GDS via OpenLane (TinyTapeout)

**Perfect for:**
- Students learning HDL & VLSI design
- Engineers preparing for tape-out
- Researchers prototyping chips
- Anyone transitioning from simulation to silicon

---

## 🎯 **Quick Start (10 Minutes)**

### 1. **Explore the Learn Module**
```bash
# Option A: Browser (no install needed)
# Go to https://github.com/sandeepkrishnam0-jpg/wafer
# Click: learn/ → levels/L01/rtl/ → ex001.v

# Option B: Run simulation locally
# Install: Node 22 (Wafer), iverilog (Icarus), or verilator
make L=01 N=001 icarus   # Run first example
```

### 2. **Pick a Path**

| Path | For | Start Here |
|------|-----|-----------|
| **Learning** | Students | [learn/README.md](README.md) → L01 gates |
| **HDL language** | Verilog, SystemVerilog, coding rules | [learn/lessons/README.md](lessons/README.md) |
| **Tape-out** | Designers | [learn/tapeout/README.md](tapeout/README.md) → P001 |
| **NPTEL PD** | Lecture companion | [learn/nptel-iitkgp-vlsi-pd/README.md](nptel-iitkgp-vlsi-pd/README.md) |
| **Advanced** | Researchers | L09-L10 (TPU, SoC) or P050-P100 |

### 3. **Study One Example (20 min)**
1. Open: `learn/levels/L01/rtl/ex001.v`
2. Read: I/O contract (I:, O:, REL:, RUN:)
3. Read: WHY/CLK/FAIL headers
4. Simulate: `make L=01 N=001 icarus`
5. Compare: Waves in GTKWave

---

## 📖 **10 Difficulty Levels (1000 Examples)**

| Level | Theme | Examples | What You Learn |
|-------|-------|----------|----------------|
| **L01** | Gates & 1-bit | 100 | AND, OR, MUX, truth tables |
| **L02** | Wider logic / ALU | 100 | 4-bit/8-bit buses, adders, flags |
| **L03** | Flops, counters, shifters | 100 | Sequential logic, state evolution |
| **L04** | FSMs | 100 | State machines, Mealy/Moore |
| **L05** | RAM, ROM, FIFO, RF | 100 | Memory, pointers, handshakes |
| **L06** | UART, SPI, PWM, GPIO | 100 | Serial protocols, timing |
| **L07** | CPU datapath & tiny cores | 100 | Instruction decode, PC, regfile |
| **L08** | Buses & SoC glue | 100 | MMIO, addr/data, slaves |
| **L09** | FPGA / ASIC / TPU PE | 100 | Processing elements, systolic |
| **L10** | Advanced SV SoC | 100 | Parameters, assertions, tiles |

**Each level has:**
- `README.md` — Overview & I/O rules
- `ANSWERS.md` (36 KB+) — Why, clock, failure analysis for ALL 100
- `CATALOG.md` — Quick reference of all examples
- `rtl/ex001.v` → `ex100.v` — Full Verilog files

---

## 🚀 **100 VLSI Tape-out Projects**

### **Beginner (P001-P020):** Real first chips
- P001: Inverter → LED (TinyTapeout)
- P007: 8-bit LED counter (blinker)
- P100: Heartbeat + parity (first GDS)

### **Intermediate (P021-P045):** SoC building blocks
- P021: UART TX
- P026: Sync FIFO
- P051: Tiny CPU (3 instructions)

### **Advanced (P046-P100):** Industry patterns
- P057: TPU PE (MAC weight-stationary)
- P099: SRAM BIST (March-C)
- P098: JTAG TAP controller

**Each project includes:**
- `rtl.v` — RTL design (synthesizable)
- `tb.v` — Self-checking testbench
- `config.json` — TinyTapeout/OpenLane config
- `sdc.tcl` — SDC constraints (50 MHz or virtual clock)
- `README.md` — Why, clock, failures, NVIDIA/Google mapping

**Verify with:**
```bash
./scripts/run_project.sh P001 icarus    # Event-driven
./scripts/run_project.sh P001 verilator # Cycle-accurate C++
./scripts/run_project.sh P001 lint      # Lint check
```

---

## 🛠️ **Three Simulators**

| Tool | Engine | Speed | Best For | Run |
|------|--------|-------|----------|-----|
| **Icarus** | Event-driven IEEE 1364 | Medium | Testbenches, VCD → GTKWave | `make L=01 N=001 icarus` |
| **Verilator** | Cycle-accurate C++ | Fast | Lint, long SoC runs | `make L=01 N=001 verilator` |
| **Wafer** | Browser event queue | Interactive | Seeing NBA, waves, die | Paste RTL into lab |

**Same RTL works on all three.** Wafer has **no** `module tb` — it's a lab, not a `$finish` runner.

---

## 🔄 **VLSI Pipeline (RTL → GDS)**

**All 100 projects follow this:**

```
Spec → RTL → Icarus/Verilator ✓
  ↓
SDC + config.json
  ↓
Yosys (synthesis)
  ↓
OpenLane/OpenROAD (place & route)
  ↓
DRC/LVS (physical verification)
  ↓
GDS (GDSII format)
  ↓
Tape-out!
```

**Detailed:** [learn/tapeout/04-pipeline.md](tapeout/04-pipeline.md)

**Beginner path (TinyTapeout, SKY130, 130 nm):**
- Open PDK
- Free tools (OpenLane, OpenROAD, Magic)
- ~160×100 µm tile, ~1k gates, real tape-out

**Industry path (NVIDIA/Google, N2/N3):**
- Same RTL, different liberty/LEF (NDA)
- Synopsys Fusion Compiler, Cadence Innovus
- Retarget if setup/hold fails
- See: [learn/tapeout/02-nvidia-google.md](tapeout/02-nvidia-google.md)

---

## 📊 **How Every Project is Verified**

| Level | Tool | Command | What It Proves |
|-------|------|---------|----------------|
| **Functional** | Icarus | `make L=03 N=015 icarus` | Event-driven 4-state, NBA |
| **Functional** | Verilator | `make L=03 N=015 verilator` | Cycle-accurate C++, lint |
| **Interactive** | Wafer | Paste RTL → lab | Waveform, die, one-step debug |
| **Synthesis** | Yosys | Via OpenLane | Gate-level netlist |
| **Physical** | Magic/Klayout | Via OpenLane | DRC/LVS violations |

---

## 🎓 **Suggested Learning Paths**

### **Path 1: Beginner HDL (2 weeks)**
```
1. Read: learn/00-index-and-method.md
2. Setup: install Icarus + Verilator
3. L01: ex001–ex050 (gates, mux, adders)
4. L03: ex001–ex030 (flops, counters)
5. L06: ex001–ex020 (UART, PWM)
6. Quiz: predict L02 ex050 output on paper before simulating
```

### **Path 2: SoC Design (4 weeks)**
```
1. Complete Path 1
2. L07: CPU datapath (instruction decode, PC)
3. L08: buses (MMIO, address decoder)
4. P021: UART TX, P023: GPIO, P051: Tiny CPU
5. P052: Assemble a mini-SoC (hello world)
```

### **Path 3: Tape-out (8+ weeks)**
```
1. Complete Path 2
2. Read: learn/tapeout/01-nodes-2026.md (what nodes exist)
3. Read: learn/tapeout/03-open-beginner-flow.md (TinyTapeout setup)
4. P001–P020: Beginner projects (LEDs, counters)
5. P100: Bring-up kit (heartbeat + parity)
6. Run: OpenLane locally on P100
7. View: GDS in Magic/Klayout
8. Submit: to TinyTapeout or foundry
```

### **Path 4: TPU/AI Accelerator (6 weeks)**
```
1. Complete Path 1
2. L09: Processing elements (MAC, systolic)
3. P057: TPU PE (weight-stationary)
4. P058: ReLU
5. P059: 2×2 MAC array
6. P061: Accumulator
7. Design: your own 4×4 PE
```

---

## 📁 **File Structure**

```
learn/
├── README.md                    # Index & overview
├── 00-index-and-method.md       # How to read this guide
├── Makefile                     # Run examples: make L=01 N=001 icarus
├── levels/
│   ├── L01/README.md            # Gates guide
│   ├── L01/ANSWERS.md           # Answer key (36 KB+, all 100)
│   ├── L01/CATALOG.md           # Quick ref
│   ├── L01/rtl/
│   │   ├── ex001.v              # Inverter
│   │   ├── ex002.v              # NAND2
│   │   └── ...ex100.v
│   ├── L02/ ... L10/            # Same structure
│
├── scripts/
│   ├── run_icarus.sh            # Icarus runner
│   ├── run_verilator.sh         # Verilator runner
│   ├── generate_examples.py     # Generate L01
│   ├── generate_l02_l10.py      # Generate L02-L10
│   └── annotate_answers.py      # Generate ANSWERS.md
│
├── tools/
│   ├── icarus.md                # Icarus Verilog guide
│   ├── verilator.md             # Verilator guide
│   ├── wafer.md                 # Browser lab guide
│   ├── clock-and-failure.md     # Master key (answer key)
│   ├── vlsi-fpga-asic.md        # VLSI/FPGA/ASIC flow
│   ├── soc-cpu-tpu.md           # Block descriptions
│   └── compare.md               # Simulator comparison
│
├── tapeout/
│   ├── README.md                # Tape-out overview
│   ├── PROJECTS.md              # All 100 projects catalog
│   ├── 01-nodes-2026.md         # Process nodes (Sep 2026)
│   ├── 02-nvidia-google.md      # GPU/TPU tape-out flow
│   ├── 03-open-beginner-flow.md # TinyTapeout + OpenLane
│   ├── 04-pipeline.md           # VLSI pipeline stages
│   ├── 05-nodes-and-rtl.md      # RTL portability
│   ├── 06-from-examples.md      # How to build a chip (worked examples)
│   ├── projects/
│   │   ├── P001/README.md       # Inverter
│   │   ├── P001/rtl.v           # RTL design
│   │   ├── P001/tb.v            # Testbench
│   │   ├── P001/config.json     # Config
│   │   ├── P001/sdc.tcl         # Constraints
│   │   ├── P002/ ... P100/      # Same structure
│   │
│   ├── openlane/README.md       # OpenLane config guide
│   └── scripts/
│       └── run_project.sh       # Project runner
│
└── projects/
    └── README.md                # Mini-projects guide
```

---

## 🔑 **Core Learning Principles**

### **1. I/O Contract (One-page rule)**
Every example starts with:
```verilog
// I: a, b (1-bit inputs)
// O: y (1-bit output)
// REL: y = a AND b (combinational)
// RUN: iverilog | verilator | wafer
// WHY: AND is the fundamental gate
// CLK: y updates immediately (no delay in simulation)
// FAIL: Forgot input assignments
// DEBUG: Check input values in VCD
```

### **2. Hardware is NOT a function**
```
function y = f(a, b);     ← Software: compute & return
  return a AND b;

// Hardware: wires that hold values over time
assign y = a AND b;       ← Combinational (zero delay)
always @(posedge clk)     ← Sequential (next clock edge)
  y <= a AND b;
```

### **3. Time matters**
- **Combinational:** `y` updates immediately
- **Sequential:** `y` updates on clock edge
- **Handshake:** When both `valid` and `ready` are 1
- **Systolic:** One hop per clock

---

## 🌍 **Real-World Context (Sep 2026)**

### **Beginner (This Repo)**
- **Node:** SkyWater SKY130, IHP ~130 nm, GF 180 nm
- **PDK:** Open source
- **Tools:** OpenLane, OpenROAD, Magic (free)
- **Size:** ~160×100 µm, ~1k gates
- **Cost:** TinyTapeout (affordable shuttle)

### **Industry**
- **Leading-edge:** TSMC N2 (GAA), N2P (ramping), N3/N3P (AI/GPU)
- **Next:** TSMC A16, Intel 18A
- **Same RTL:** Different liberty/LEF (NDA, not in this repo)
- **Cost:** Millions (full custom mask set)

**See:** [learn/tapeout/01-nodes-2026.md](tapeout/01-nodes-2026.md)

---

## 🚀 **Installation & Setup**

### **Option 1: Browser Only (Fastest)**
- ✅ No install needed
- ✅ Open [https://github.com/sandeepkrishnam0-jpg/wafer](https://github.com/sandeepkrishnam0-jpg/wafer)
- ✅ Read examples, click on files
- ⚠️ Can't run simulations locally

### **Option 2: Wafer App (Recommended)**
```bash
# Install Node 22
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt-get install -y nodejs

# Clone wafer repo
git clone https://github.com/sandeepkrishnam0-jpg/wafer.git
cd wafer

# Install & run
npm install
npm run dev
# Open http://localhost:5173
```

### **Option 3: CLI Simulators (Full Control)**
```bash
# Ubuntu/Debian
sudo apt-get install -y iverilog gtkwave verilator

# macOS
brew install icarus-verilog gtkwave verilator

# Test
cd wafer/learn
make L=01 N=001 icarus
```

---

## 📚 **Key Documents**

| Document | Length | What It Covers |
|----------|--------|----------------|
| [learn/README.md](README.md) | 4 KB | Index of all resources |
| [learn/00-index-and-method.md](00-index-and-method.md) | 2 KB | How to use this guide |
| [learn/tools/clock-and-failure.md](tools/clock-and-failure.md) | 6 KB | **Master key** — common mistakes |
| [learn/tapeout/README.md](tapeout/README.md) | 3 KB | Tape-out overview |
| [learn/tapeout/04-pipeline.md](tapeout/04-pipeline.md) | 3.4 KB | RTL → GDS pipeline |
| [learn/tapeout/06-from-examples.md](tapeout/06-from-examples.md) | 11 KB | **Worked examples** — build a chip |
| [learn/tapeout/PROJECTS.md](tapeout/PROJECTS.md) | 13 KB | **All 100 projects** with descriptions |

---

## ✅ **Verification Checklist**

Before tape-out, every project must:

- [ ] **Icarus:** `./scripts/run_project.sh PxNN icarus` → PASS
- [ ] **Verilator:** `./scripts/run_project.sh PxNN verilator` → PASS
- [ ] **Lint:** `./scripts/run_project.sh PxNN lint` → no errors
- [ ] **Synthesis:** Yosys → no warnings
- [ ] **DRC:** Magic/Klayout → no violations
- [ ] **LVS:** → no mismatches
- [ ] **Timing:** STA → no setup/hold violations
- [ ] **Pad frame:** Power, ground, IOs all connected
- [ ] **GDS:** Valid GDSII format

---

## 🎁 **Bonus: Sources & References**

**Academic & Industry**
- Icarus Verilog: https://steveicarus.github.io/iverilog/
- Verilator: https://veripool.org/guide/latest/example_cc.html
- PicoSoC (YosysHQ): https://github.com/YosysHQ/picorv32/tree/master/picosoc
- Tiny TPU: https://github.com/tiny-tpu-v2/tiny-tpu
- ETH Zürich VLSI: https://vlsi.ethz.ch/wiki/VLSI_Lectures
- Wally RISC-V SoC (ASEE): HDL + Verilator + FPGA

**In This Repo**
- All 1000 RTL examples = **original teaching code**
- Not copies — designed for learning
- Covers gates → TPU PE range

---

## 🤝 **Contributing**

**Want to add more projects?**
1. Fork https://github.com/sandeepkrishnam0-jpg/wafer
2. Add `learn/tapeout/projects/PNNN/` with rtl.v, tb.v, config.json, sdc.tcl
3. Verify: `./scripts/run_project.sh PNNN icarus`
4. Document: README.md with why/clock/failures
5. Submit PR

**Bug fixes & improvements welcome!**

---

## 📞 **Support**

- **Issues:** GitHub Issues
- **Discussions:** GitHub Discussions
- **Questions:** Ask in Issues (with "question" label)

---

## 📄 **License**

[Check LICENSE file](https://github.com/sandeepkrishnam0-jpg/wafer/blob/main/LICENSE)

---

## 🎉 **Get Started!**

**Pick your path:**
1. **Learn:** `learn/README.md`
2. **Tape-out:** `learn/tapeout/README.md`
3. **NPTEL VLSI PD:** `learn/nptel-iitkgp-vlsi-pd/README.md`
4. **Run:** `make L=01 N=001 icarus`

**Happy designing!** 🚀
