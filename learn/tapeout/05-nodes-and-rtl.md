# Same RTL, many nanometers — what ports and what does not

## What *is* portable (all 100 projects)

- Synthesizable Verilog: `assign`, `always @(posedge clk)`, NBA, memories as arrays  
- Testbench idea: clock, reset, poke, `$display`  
- Protocols: UART 8N1, Wishbone-style `addr/data/we`, valid/ready  
- Microarch: PE MAC, FIFO pointers, 2FF CDC  

That is why P007 (8-bit counter) is a legal TinyTapeout *and* a legal block inside a 2 nm GPU — NVIDIA will still have counters.

## What is *not* portable (do not pretend)

| You write | 130 nm OpenLane | 3 nm / 2 nm NDA PDK |
|---|---|---|
| `reg [7:0] mem[0:15]` | Flops (huge) or OpenRAM | SRAM compiler, different wrapper |
| `always @(posedge clk or negedge rst_n)` | Check lib has async pin | Vt-specific cells, set_dont_touch |
| Clock gate `clk&en` | **Illegal** (glitch) | Integrated clock-gating cell from PDK |
| Multiplier 16×16 combo | May miss 50 MHz | Still want pipeline at GHz |
| IO `output [7:0] gpio` | GPIO 3.3 V cells | Different pad ring, ESD, level shifters |
| No UPF | One rail | Many islands, retention, ISO cells |
| STA 1 corner | Typical | Slow/fast, aging, IR, SI |
| Package | QFN/TT | CoWoS + HBM PHY (not Verilog you write here) |

## How to “incorporate all nanometer chips” in these projects

Each README has a **Nodes** line:

```
NODES: rtl-portable | beginner: SKY130/IHP130/GF180 @ ≤50 MHz
       industry: retarget Liberty (N3/N2) + pipeline if STA fails
```

Procedure if you *did* have an N3 PDK (you don’t in this repo):

1. Keep `rtl.v` / `tb.v` — **do not rewrite the ISA**.  
2. Swap `techlef` / `liberty` / `tluplus`.  
3. Re-run synth+STA. If setup fails, **add a pipeline flop** (that is P003 → P004 thinking) or lower the clock.  
4. Re-verify with the **same TB** (that is the point of a self-checking bench).  
5. Hold/min-pulse will appear; CTS/ECO, not RTL, usually.

FPGA path (same RTL): Yosys `synth_ice40` / Vivado — another “node” (LUT). Wafer is the educational node with **no geometry**.

## Beginner rule

Until a project’s README says `WAFER: no`, you may:

1. Wafer-step it  
2. Icarus/Verilator the TB  
3. OpenLane it on **130 nm**

Do not claim N2 GDS. Claim **N2-shaped flow** with a 130 nm PDK.
