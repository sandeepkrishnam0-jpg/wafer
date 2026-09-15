# 6. HDL, VLSI, FPGA, ASIC

ETH Zürich’s [VLSI lectures](https://vlsi.ethz.ch/wiki/VLSI_Lectures) draw the same pipeline this industry uses:

```
Spec → RTL (HDL) → sim (Icarus/Verilator/Wafer)
     → synthesis (Yosys / Design Compiler)
     → place & route (nextpnr / Innovus)
     → GDS / bitstream
     → chip or FPGA
```

## 6.1 HDL

Hardware Description Language (Verilog / SystemVerilog / VHDL) describes **structure and time**, not software steps. `for` in RTL unrolls into hardware when synthesizable; in a TB it is just a loop.

## 6.2 FPGA vs ASIC

| | FPGA | ASIC |
|---|---|---|
| After RTL | Bitstream into LUTs/FFs/BRAM | GDSII polygons, mask set |
| Clock | On-board oscillators, MMCM | Generated, many domains, STA |
| Memory | BRAM primitives | SRAM compilers (PDK) |
| Cost of a bug | Reconfigure | New masks |
| Teaching target | iCE40 + PicoSoC | OpenLane / TinyTapeout later |

PicoSoC’s Makefile ([YosysHQ](https://github.com/YosysHQ/picorv32/blob/master/picosoc/Makefile)) is the canonical open FPGA path: `yosys` → `nextpnr-ice40` → `iverilog` testbench.

## 6.3 VLSI concerns you will meet at L09–L10

- **Reset synchronizer** — async assert, sync deassert
- **Clock-domain crossing** — 2FF or async FIFO
- **Clock gating** — save dynamic power
- **Scan / DFT** — test mux on flops (mentioned, not a full DFT kit)
- **PPA** — power, performance, area after synthesis (not modeled in Wafer)

None of these change the I/O *function*; they change **when** and **how reliably** the function meets silicon.

## 6.4 Tape-out lab (100 projects)

The worked path — NVIDIA/Google pipeline, 2026 nodes (N2/N3 vs SKY130), and 100 projects with Icarus/Verilator TBs — is **[tapeout/](../tapeout/README.md)**. Start at [06-from-examples.md](../tapeout/06-from-examples.md).

