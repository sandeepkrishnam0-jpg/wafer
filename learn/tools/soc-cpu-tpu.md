# 7. SoC, CPU, TPU

## 7.1 CPU

A CPU **fetches** an instruction, **decodes** opcode/regs, **executes** on an ALU, **writes** a register or memory.

```
PC → IMEM → IR → decode → RF/ALU/dmem → PC'
```

Wafer’s PicoSoC is an 8-bit teaching core (custom 16-bit ISA), not PicoRV32.  
[PicoRV32/PicoSoC](https://github.com/YosysHQ/picorv32/tree/master/picosoc) is a real RISC-V example: SPI flash + SRAM + UART.

**I/O:** `clk, rst` in; `gpio`, `uart_tx` out. Internally, the PC is just another flop.

## 7.2 SoC

System-on-Chip = CPU + memories + **MMIO peripherals** on a **bus**.

```
  CPU ──► interconnect (Wishbone / AXI-Lite)
            ├─ RAM
            ├─ GPIO
            └─ UART
```

A write is: `addr` + `data` + `we` (Wishbone-style, Wafer lab) or AXI `AW/W/B` handshakes (L08).

**I/O relation:** CPU `store` → bus write → slave register → pin. UART `HELLO` is five stores of character bytes into a TX shifter.

## 7.3 TPU (teaching scale)

Google’s TPU is a **systolic array** of MACs. Open teaching RTL: [tiny-tpu](https://github.com/tiny-tpu-v2/tiny-tpu), [tinytinyTPU](https://github.com/Alanma23/tinytinyTPU), [NYCU systolic lab](https://nycu-caslab.github.io/AAML2024/labs/lab_3.html).

One **PE**:

```
psum_out = psum_in + (activation * weight)
activation flows RIGHT, psum flows DOWN, one clock per hop
```

**I/O:** weights preloaded (weight-stationary) or streamed; activations enter the left; results drip out the bottom after `N` cycles for an `N×N` array. L09 examples are 1 PE and 2×2 — not a datacenter chip.

## 7.4 How the three simulators see these

| Block | Wafer | Icarus | Verilator |
|---|---|---|---|
| ALU / GPIO | Labs | TB vectors | lint + C++ |
| UART shifter | UART lab | VCD bits | `--binary` |
| Pico-like CPU | PicoSoC lab | boot ROM `$display` | long programs |
| Wishbone | Wishbone lab | bus TB | SoC CI |
| Systolic 2×2 | subset if no SV | yes | yes, preferred |
