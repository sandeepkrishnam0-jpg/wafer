# 100 VLSI projects (beginner → tape-out)

Each folder: `rtl.v` + `tb.v` + README (why, clock, failures, OpenLane/NVIDIA mapping).
Run: `./scripts/run_project.sh P001 icarus` · pipeline: [04-pipeline.md](04-pipeline.md).

| ID | Title | Diff | Wafer | I → O |
|---|---|---|---|---|
| [P001](projects/P001/README.md) | Inverter (tie to a TT LED) | beginner | `alu` | a → y |
| [P002](projects/P002/README.md) | NAND2 | beginner | `alu` | a,b → y |
| [P003](projects/P003/README.md) | 2:1 mux (IO mux on a TinyTapeout pin) | beginner | `alu` | sel,d0,d1 → y |
| [P004](projects/P004/README.md) | 4-bit adder with carry (ALU slice) | beginner | `alu` | a,b,cin → s,cout |
| [P005](projects/P005/README.md) | 8-bit ALU (Wafer ALU lab as a chip) | beginner | `alu` | op,a,b → y,z |
| [P006](projects/P006/README.md) | D-flop with sync reset (standard cell FF) | beginner | `blink` | clk,rst,d → q |
| [P007](projects/P007/README.md) | 8-bit LED counter (blinker tapeout) | beginner | `blink` | clk,rst → led[7:0] |
| [P008](projects/P008/README.md) | Clock enable flop (not a gated clock) | beginner | `blink` | clk,rst,en,d → q |
| [P009](projects/P009/README.md) | PWM (analog-ish pin from digital) | beginner | `blink` | clk,rst,duty[7:0] → pwm |
| [P010](projects/P010/README.md) | Shift register / UART cousin | beginner | `uart` | clk,rst,din → q[7:0] |
| [P011](projects/P011/README.md) | Equality 8-bit (address hit) | beginner | `alu` | a,b → eq |
| [P012](projects/P012/README.md) | Priority encoder 8-to-3 (IRQ) | beginner | `alu` | d[7:0] → id,valid |
| [P013](projects/P013/README.md) | Popcount 8 (Hamming — crypto/TPU helper) | beginner | `alu` | a → c[3:0] |
| [P014](projects/P014/README.md) | 7-segment decoder | beginner | `alu` | bcd[3:0] → seg[6:0] |
| [P015](projects/P015/README.md) | Saturating add 8 (audio/NPU) | beginner | `alu` | a,b → y |
| [P016](projects/P016/README.md) | Mod-10 BCD digit | beginner | `blink` | clk,rst → q[3:0] |
| [P017](projects/P017/README.md) | PISO (load a byte, shift out) | beginner | `uart` | clk,rst,load,p[7:0] → s |
| [P018](projects/P018/README.md) | SIPO (serial to byte) | beginner | `uart` | clk,rst,din → q[7:0] |
| [P019](projects/P019/README.md) | Ring counter (one-hot stepper) | beginner | `blink` | clk,rst → q[3:0] |
| [P020](projects/P020/README.md) | Divide-by-2 (clock divider — careful) | beginner | `blink` | clk,rst → clk_div |
| [P021](projects/P021/README.md) | UART TX 8N1 (Wafer UART as silicon) | intermediate | `uart` | clk,rst,start,data → tx,busy |
| [P022](projects/P022/README.md) | Baud tick (UART prescaler) | intermediate | `uart` | clk,rst → tick |
| [P023](projects/P023/README.md) | GPIO MMIO register | intermediate | `wishbone` | clk,rst,we,wdata → gpio |
| [P024](projects/P024/README.md) | Wishbone-style GPIO slave with addr | intermediate | `wishbone` | clk,rst,we,addr,data → gpio |
| [P025](projects/P025/README.md) | Address decoder 4 slaves | intermediate | `wishbone` | addr[7:0] → sel[3:0] |
| [P026](projects/P026/README.md) | Sync FIFO 8×8 | intermediate | `wishbone` | clk,rst,wr,rd,wdata → rdata,empty,full |
| [P027](projects/P027/README.md) | 16×8 RAM (async read) | intermediate | `wishbone` | clk,we,addr,wdata → rdata |
| [P028](projects/P028/README.md) | Register file 8×8 1W2R | intermediate | `pico` | clk,we,wa,ra1,ra2,wd → rd1,rd2 |
| [P029](projects/P029/README.md) | Combo ROM boot vectors (IMEM) | intermediate | `pico` | addr[2:0] → data[15:0] |
| [P030](projects/P030/README.md) | Mealy 101 detector | intermediate | `blink` | clk,rst,din → hit |
| [P031](projects/P031/README.md) | Moore 110 detector | intermediate | `blink` | clk,rst,din → hit |
| [P032](projects/P032/README.md) | valid/ready skid (1-deep) | intermediate | `wishbone` | clk,rst,valid_i,data_i,ready_o → ready_i,valid_o,data_o |
| [P033](projects/P033/README.md) | Round-robin arbiter 2 masters | intermediate | `wishbone` | clk,rst,r0,r1 → g0,g1 |
| [P034](projects/P034/README.md) | AXI-Lite AW handshake sketch | intermediate | `no` | clk,rst,awvalid,awaddr → awready,latched |
| [P035](projects/P035/README.md) | SPI master 8-bit (mode-0-ish) | intermediate | `no` | clk,rst,go,dout,miso → sclk,mosi,done,din |
| [P036](projects/P036/README.md) | CRC-8 poly 0x07 byte | intermediate | `no` | clk,rst,valid,data → crc |
| [P037](projects/P037/README.md) | Stack LIFO 8×8 | intermediate | `wishbone` | clk,rst,push,pop,wdata → rdata,empty |
| [P038](projects/P038/README.md) | Traffic-light FSM (timer) | intermediate | `blink` | clk,rst → r,y,g |
| [P039](projects/P039/README.md) | 2FF synchronizer (CDC) | advanced | `no` | clk,rst,async_in → sync |
| [P040](projects/P040/README.md) | Reset synchronizer (async assert, sync deassert) | advanced | `no` | clk,rst_n_async → rst_n_sync |
| [P041](projects/P041/README.md) | Illegal ICG (clk AND en) — hazard demo | advanced | `no` | clk,en → gclk |
| [P042](projects/P042/README.md) | Gray-code counter (CDC pointer) | advanced | `blink` | clk,rst → g[3:0] |
| [P043](projects/P043/README.md) | Async FIFO pointers (2-clk sketch, one clk in TB) | advanced | `no` | clk,rst,wr,rd,wdata → rdata,empty,full |
| [P044](projects/P044/README.md) | Watchdog timer | intermediate | `blink` | clk,rst,kick → bite |
| [P045](projects/P045/README.md) | Prescaler 8-bit (1 Hz from fast clk — small DIV) | intermediate | `blink` | clk,rst → tick |
| [P046](projects/P046/README.md) | MMIO UART kick (CPU store → start pulse) | intermediate | `uart` | clk,rst,we,wdata → start,data |
| [P047](projects/P047/README.md) | LFSR-8 (PRNG / BIST) | intermediate | `blink` | clk,rst,en → q |
| [P048](projects/P048/README.md) | PC + increment / load (CPU fetch) | advanced | `pico` | clk,rst,load,tgt → pc |
| [P049](projects/P049/README.md) | Pico-like instruction decode | advanced | `pico` | ir[15:0] → op,rd,rs,rt,imm |
| [P050](projects/P050/README.md) | ALU + writeback flop | advanced | `pico` | clk,rst,we,op,a,b → y |
| [P051](projects/P051/README.md) | Tiny 3-instruction CPU (LDI/ADD/OUT) | advanced | `pico` | clk,rst → gpio,pc |
| [P052](projects/P052/README.md) | SoC stub HELLO-A + GPIO 0xA5 | advanced | `pico` | clk,rst → gpio,uart_char,uart_stb |
| [P053](projects/P053/README.md) | RV32I ALU slice | advanced | `no` | op,a,b [31:0] → y[31:0] |
| [P054](projects/P054/README.md) | 3-stage pipe (F/E/W toy) | advanced | `pico` | clk,rst,din → dout |
| [P055](projects/P055/README.md) | Direct-mapped cache tag (4 lines) | advanced | `no` | clk,rst,we,addr,wdata → hit,rdata |
| [P056](projects/P056/README.md) | Scoreboard 4 busy bits | advanced | `pico` | clk,rst,set,clr,idx → busy |
| [P057](projects/P057/README.md) | TPU PE MAC weight-stationary | advanced | `no` | clk,rst,load_w,w,a,psum_in → psum_out,a_out |
| [P058](projects/P058/README.md) | ReLU INT16 | advanced | `no` | x signed 16 → y |
| [P059](projects/P059/README.md) | 2×2 MAC array (teaching, not full systolic add) | advanced | `no` | clk,rst,load,a0,a1,w00..w11 → c00..c11 |
| [P060](projects/P060/README.md) | Quantize 16→8 sat+shift | advanced | `no` | x[15:0] → q[7:0] |
| [P061](projects/P061/README.md) | Accumulator MAC (inner product) | advanced | `no` | clk,rst,a,w → p |
| [P062](projects/P062/README.md) | Parity bit on a byte (link) | intermediate | `alu` | d[7:0] → p |
| [P063](projects/P063/README.md) | Memory with parity write | advanced | `wishbone` | clk,we,addr,wdata → rdata,bad |
| [P064](projects/P064/README.md) | Scan-flop sketch (mux D vs SI) | advanced | `no` | clk,rst,se,d,si → q |
| [P065](projects/P065/README.md) | Glitch-free clock mux (toggle FF style toy) | advanced | `no` | clk,rst,sel → q_sel |
| [P066](projects/P066/README.md) | Bus timeout (we without ack) | advanced | `wishbone` | clk,rst,we → timeout |
| [P067](projects/P067/README.md) | IRQ mask + pending | advanced | `wishbone` | clk,rst,irq_in,mask,ack → irq_out,pend |
| [P068](projects/P068/README.md) | Simple timer MMIO | advanced | `wishbone` | clk,rst,we,wdata → cnt,irq |
| [P069](projects/P069/README.md) | Min/max unsigned 8 | beginner | `alu` | a,b → mn,mx |
| [P070](projects/P070/README.md) | Barrel shift left 8 | beginner | `alu` | a,sh[2:0] → y |
| [P071](projects/P071/README.md) | Leading-zero count 8 | intermediate | `alu` | a → n[3:0] |
| [P072](projects/P072/README.md) | Hazard: combo loop (illegal) — documented fail | advanced | `no` | clk,rst,en → q |
| [P073](projects/P073/README.md) | TinyTapeout-style IO mux (sel pads) | intermediate | `blink` | clk,rst,sel,led,tx → uo[7:0] |
| [P074](projects/P074/README.md) | ASIC top wrapper (clk,rst,gpio) integrating counter | advanced | `blink` | clk,rst → gpio |
| [P075](projects/P075/README.md) | Signoff checklist dummy (heartbeat + parity) | advanced | `blink` | clk,rst → hb,alive_par |
| [P076](projects/P076/README.md) | Multi-cycle path toy (valid every 4) | advanced | `no` | clk,rst,din → dout,valid |
| [P077](projects/P077/README.md) | Hold-danger: async input into one flop (bad CDC) | advanced | `no` | clk,rst,async_in → q |
| [P078](projects/P078/README.md) | Output registered UART bit (pad flop) | intermediate | `uart` | clk,rst,tx_i → tx_o |
| [P079](projects/P079/README.md) | Constant ID register (JEDEC-style toy) | beginner | `alu` | none → id[7:0] |
| [P080](projects/P080/README.md) | Debounce (2-sample) | intermediate | `blink` | clk,rst,noisy → clean |
| [P081](projects/P081/README.md) | One-hot check flop (safety) | advanced | `blink` | clk,rst,oh[3:0] → err |
| [P082](projects/P082/README.md) | NMI latch | advanced | `wishbone` | clk,rst,nmi,ack → pending |
| [P083](projects/P083/README.md) | Halt latch (CPU) | advanced | `pico` | clk,rst,halt_req → halted |
| [P084](projects/P084/README.md) | Byte swap / endian helper | beginner | `alu` | a[15:0] → y[15:0] |
| [P085](projects/P085/README.md) | Mask-and-OR (atomic set bits toy, combo) | beginner | `alu` | old,setm → y |
| [P086](projects/P086/README.md) | Pipeline bubble (valid bit) | advanced | `pico` | clk,rst,in_v,in_d → out_v,out_d |
| [P087](projects/P087/README.md) | Fence / drain counter | advanced | `pico` | clk,rst,issue,drain → busy_n |
| [P088](projects/P088/README.md) | One-bit ECC odd parity on 4-bit nibble | intermediate | `alu` | d[3:0] → p |
| [P089](projects/P089/README.md) | Power-on counter (trim cycles) | advanced | `blink` | clk,rst → ready |
| [P090](projects/P090/README.md) | Lockstep compare (dual flop) | advanced | `no` | clk,rst,d → q,mismatch |
| [P091](projects/P091/README.md) | Rising-edge pulse (0→1 detector) | beginner | `blink` | clk,rst,d → pulse |
| [P092](projects/P092/README.md) | 4×4 combinational multiplier | intermediate | `alu` | a[3:0],b[3:0] → y[7:0] |
| [P093](projects/P093/README.md) | UART RX 8N1 (1 clk/bit, Wafer cousin) | intermediate | `uart` | clk,rst,rx → data,stb |
| [P094](projects/P094/README.md) | GPIO pad with output-enable (tri-state) | intermediate | `wishbone` | clk,rst,oe,drv → pad,sample |
| [P095](projects/P095/README.md) | TMR majority voter (SEU) | intermediate | `alu` | a,b,c → y |
| [P096](projects/P096/README.md) | Hamming(7,4) encoder | intermediate | `alu` | d[3:0] → c[6:0] |
| [P097](projects/P097/README.md) | Power-domain isolation clamp | advanced | `no` | clk,rst,iso,d → q |
| [P098](projects/P098/README.md) | JTAG TAP FSM (IEEE 1149.1 toy: TLR/RTI/Shift-DR) | advanced | `no` | clk,rst,tms → state[1:0],tdo |
| [P099](projects/P099/README.md) | SRAM BIST March-C toy (4×8) | advanced | `wishbone` | clk,rst,go → fail,done |
| [P100](projects/P100/README.md) | Final: blink+id+parity bring-up kit | advanced | `blink` | clk,rst → led,id,par |

## Suggested order

- **Beginner silicon:** P001–P020, then **P100** (heartbeat kit) as first GDS.
- **SoC:** P021 UART TX + P093 UART RX + P023 GPIO + P051 CPU + P052 SoC stub.
- **TPU cartoon:** P057 PE, P058 ReLU, P059 2×2, P060 quant, P061 acc.
- **Industry hygiene:** P039–P040 CDC/reset, P041 illegal ICG, P064 scan, P076 multicycle SDC, P097 isolation, P098 JTAG, P099 BIST.

## How every project is verified

| Tool | Command | What it proves |
|---|---|---|
| Icarus | `./scripts/run_project.sh P0NN icarus` | Event-driven 4-state, NBA (same family as Wafer) |
| Verilator | `./scripts/run_project.sh P0NN verilator` | Cycle-accurate C++, lint |
| Wafer | paste `rtl.v` into the lab named in the README | Interactive NBA / waveform / die |

`tb.v` is the self-checking bench (`$fatal` on mismatch, `PASS P0NN` on success). Wafer has no `module tb` — it is a lab, not a `$finish` runner.

## VLSI process (all 100, same skeleton)

See [04-pipeline.md](04-pipeline.md). NVIDIA/Google mapping: [02-nvidia-google.md](02-nvidia-google.md). Beginner GDS: [03-open-beginner-flow.md](03-open-beginner-flow.md). Nodes (N2/N3 vs SKY130): [01-nodes-2026.md](01-nodes-2026.md). Composing L01–L10 examples into a chip: [06-from-examples.md](06-from-examples.md).

Each folder also has `sdc.tcl` (50 MHz or virtual clock) and `config.json` (LibreLane/OpenLane/TinyTapeout).

## Nodes

RTL does **not** encode 130 nm vs 2 nm. Beginner tape-out = SKY130 / IHP130 / GF180 via TinyTapeout. Industry retarget = swap Liberty/LEF (NDA) and re-STA; add pipeline flops if setup fails. There is no TSMC N2 PDK in this repo.
