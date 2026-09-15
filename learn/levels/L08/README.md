# Level 08 — On-chip buses and SoC glue

**Answers:** [ANSWERS.md](ANSWERS.md) (why this RTL, clock, when it fails).

**I/O law:** addr/data/we or valid/ready move bytes to slaves.

**Tools:** Icarus (`./scripts/run_icarus.sh rtl/ex001.v`), Verilator, Wafer lab `wishbone` when the header says so.

## How to write these

1. List ports. Mark each as input (stimulus) or output (result).
2. Decide combo (`assign` / `always @(*)`) vs sequential (`always @(posedge clk)`).
3. Write the Boolean or the flop update. That *is* the I/O relation.
4. Reset sequential logic. X on `q` at time 0 is not a bug in Icarus — it is uninitialized.

## Catalog (100 examples)

| # | Module | Title | Inputs | Outputs |
|---|---|---|---|---|
| 001 | `l08_ex001` | Wishbone-style GPIO slave | clk,rst, we, addr, data | gpio |
| 002 | `l08_ex002` | Address decoder 4 slaves | addr[7:0] | sel[3:0] |
| 003 | `l08_ex003` | Round-robin arbiter 2 masters | clk,rst, r0, r1 | g0,g1 |
| 004 | `l08_ex004` | AXI-Lite AW handshake (sketch) | clk,rst, awvalid, awready_force | awready, latched |
| 005 | `l08_ex005` | MMIO UART TX register | clk,rst, we, wdata | start, data |
| 006 | `l08_ex006` | MMIO map hit 0x00 | we,addr,data | reg0 |
| 007 | `l08_ex007` | MMIO map hit 0x00 | we,addr,data | reg0 |
| 008 | `l08_ex008` | MMIO map hit 0x00 | we,addr,data | reg0 |
| 009 | `l08_ex009` | MMIO map hit 0x00 | we,addr,data | reg0 |
| 010 | `l08_ex010` | MMIO map hit 0x00 | we,addr,data | reg0 |
| 011 | `l08_ex011` | MMIO map hit 0x00 | we,addr,data | reg0 |
| 012 | `l08_ex012` | MMIO map hit 0x00 | we,addr,data | reg0 |
| 013 | `l08_ex013` | MMIO map hit 0x00 | we,addr,data | reg0 |
| 014 | `l08_ex014` | MMIO map hit 0x00 | we,addr,data | reg0 |
| 015 | `l08_ex015` | MMIO map hit 0x00 | we,addr,data | reg0 |
| 016 | `l08_ex016` | MMIO map hit 0x00 | we,addr,data | reg0 |
| 017 | `l08_ex017` | MMIO map hit 0x00 | we,addr,data | reg0 |
| 018 | `l08_ex018` | MMIO map hit 0x00 | we,addr,data | reg0 |
| 019 | `l08_ex019` | MMIO map hit 0x00 | we,addr,data | reg0 |
| 020 | `l08_ex020` | MMIO map hit 0x00 | we,addr,data | reg0 |
| 021 | `l08_ex021` | MMIO map hit 0x00 | we,addr,data | reg0 |
| 022 | `l08_ex022` | MMIO map hit 0x10 | we,addr,data | reg0 |
| 023 | `l08_ex023` | MMIO map hit 0x10 | we,addr,data | reg0 |
| 024 | `l08_ex024` | MMIO map hit 0x10 | we,addr,data | reg0 |
| 025 | `l08_ex025` | MMIO map hit 0x10 | we,addr,data | reg0 |
| 026 | `l08_ex026` | MMIO map hit 0x10 | we,addr,data | reg0 |
| 027 | `l08_ex027` | MMIO map hit 0x10 | we,addr,data | reg0 |
| 028 | `l08_ex028` | MMIO map hit 0x10 | we,addr,data | reg0 |
| 029 | `l08_ex029` | MMIO map hit 0x10 | we,addr,data | reg0 |
| 030 | `l08_ex030` | MMIO map hit 0x10 | we,addr,data | reg0 |
| 031 | `l08_ex031` | MMIO map hit 0x10 | we,addr,data | reg0 |
| 032 | `l08_ex032` | MMIO map hit 0x10 | we,addr,data | reg0 |
| 033 | `l08_ex033` | MMIO map hit 0x10 | we,addr,data | reg0 |
| 034 | `l08_ex034` | MMIO map hit 0x10 | we,addr,data | reg0 |
| 035 | `l08_ex035` | MMIO map hit 0x10 | we,addr,data | reg0 |
| 036 | `l08_ex036` | MMIO map hit 0x10 | we,addr,data | reg0 |
| 037 | `l08_ex037` | MMIO map hit 0x10 | we,addr,data | reg0 |
| 038 | `l08_ex038` | MMIO map hit 0x20 | we,addr,data | reg0 |
| 039 | `l08_ex039` | MMIO map hit 0x20 | we,addr,data | reg0 |
| 040 | `l08_ex040` | MMIO map hit 0x20 | we,addr,data | reg0 |
| 041 | `l08_ex041` | MMIO map hit 0x20 | we,addr,data | reg0 |
| 042 | `l08_ex042` | MMIO map hit 0x20 | we,addr,data | reg0 |
| 043 | `l08_ex043` | MMIO map hit 0x20 | we,addr,data | reg0 |
| 044 | `l08_ex044` | MMIO map hit 0x20 | we,addr,data | reg0 |
| 045 | `l08_ex045` | MMIO map hit 0x20 | we,addr,data | reg0 |
| 046 | `l08_ex046` | MMIO map hit 0x20 | we,addr,data | reg0 |
| 047 | `l08_ex047` | MMIO map hit 0x20 | we,addr,data | reg0 |
| 048 | `l08_ex048` | MMIO map hit 0x20 | we,addr,data | reg0 |
| 049 | `l08_ex049` | MMIO map hit 0x20 | we,addr,data | reg0 |
| 050 | `l08_ex050` | MMIO map hit 0x20 | we,addr,data | reg0 |
| 051 | `l08_ex051` | MMIO map hit 0x20 | we,addr,data | reg0 |
| 052 | `l08_ex052` | MMIO map hit 0x20 | we,addr,data | reg0 |
| 053 | `l08_ex053` | MMIO map hit 0x20 | we,addr,data | reg0 |
| 054 | `l08_ex054` | MMIO map hit 0x30 | we,addr,data | reg0 |
| 055 | `l08_ex055` | MMIO map hit 0x30 | we,addr,data | reg0 |
| 056 | `l08_ex056` | MMIO map hit 0x30 | we,addr,data | reg0 |
| 057 | `l08_ex057` | MMIO map hit 0x30 | we,addr,data | reg0 |
| 058 | `l08_ex058` | MMIO map hit 0x30 | we,addr,data | reg0 |
| 059 | `l08_ex059` | MMIO map hit 0x30 | we,addr,data | reg0 |
| 060 | `l08_ex060` | MMIO map hit 0x30 | we,addr,data | reg0 |
| 061 | `l08_ex061` | MMIO map hit 0x30 | we,addr,data | reg0 |
| 062 | `l08_ex062` | MMIO map hit 0x30 | we,addr,data | reg0 |
| 063 | `l08_ex063` | MMIO map hit 0x30 | we,addr,data | reg0 |
| 064 | `l08_ex064` | MMIO map hit 0x30 | we,addr,data | reg0 |
| 065 | `l08_ex065` | MMIO map hit 0x30 | we,addr,data | reg0 |
| 066 | `l08_ex066` | MMIO map hit 0x30 | we,addr,data | reg0 |
| 067 | `l08_ex067` | MMIO map hit 0x30 | we,addr,data | reg0 |
| 068 | `l08_ex068` | MMIO map hit 0x30 | we,addr,data | reg0 |
| 069 | `l08_ex069` | MMIO map hit 0x30 | we,addr,data | reg0 |
| 070 | `l08_ex070` | MMIO map hit 0x40 | we,addr,data | reg0 |
| 071 | `l08_ex071` | MMIO map hit 0x40 | we,addr,data | reg0 |
| 072 | `l08_ex072` | MMIO map hit 0x40 | we,addr,data | reg0 |
| 073 | `l08_ex073` | MMIO map hit 0x40 | we,addr,data | reg0 |
| 074 | `l08_ex074` | MMIO map hit 0x40 | we,addr,data | reg0 |
| 075 | `l08_ex075` | MMIO map hit 0x40 | we,addr,data | reg0 |
| 076 | `l08_ex076` | MMIO map hit 0x40 | we,addr,data | reg0 |
| 077 | `l08_ex077` | MMIO map hit 0x40 | we,addr,data | reg0 |
| 078 | `l08_ex078` | MMIO map hit 0x40 | we,addr,data | reg0 |
| 079 | `l08_ex079` | MMIO map hit 0x40 | we,addr,data | reg0 |
| 080 | `l08_ex080` | MMIO map hit 0x40 | we,addr,data | reg0 |
| 081 | `l08_ex081` | MMIO map hit 0x40 | we,addr,data | reg0 |
| 082 | `l08_ex082` | MMIO map hit 0x40 | we,addr,data | reg0 |
| 083 | `l08_ex083` | MMIO map hit 0x40 | we,addr,data | reg0 |
| 084 | `l08_ex084` | MMIO map hit 0x40 | we,addr,data | reg0 |
| 085 | `l08_ex085` | MMIO map hit 0x40 | we,addr,data | reg0 |
| 086 | `l08_ex086` | MMIO map hit 0x50 | we,addr,data | reg0 |
| 087 | `l08_ex087` | MMIO map hit 0x50 | we,addr,data | reg0 |
| 088 | `l08_ex088` | MMIO map hit 0x50 | we,addr,data | reg0 |
| 089 | `l08_ex089` | MMIO map hit 0x50 | we,addr,data | reg0 |
| 090 | `l08_ex090` | MMIO map hit 0x50 | we,addr,data | reg0 |
| 091 | `l08_ex091` | MMIO map hit 0x50 | we,addr,data | reg0 |
| 092 | `l08_ex092` | MMIO map hit 0x50 | we,addr,data | reg0 |
| 093 | `l08_ex093` | MMIO map hit 0x50 | we,addr,data | reg0 |
| 094 | `l08_ex094` | MMIO map hit 0x50 | we,addr,data | reg0 |
| 095 | `l08_ex095` | MMIO map hit 0x50 | we,addr,data | reg0 |
| 096 | `l08_ex096` | MMIO map hit 0x50 | we,addr,data | reg0 |
| 097 | `l08_ex097` | MMIO map hit 0x50 | we,addr,data | reg0 |
| 098 | `l08_ex098` | MMIO map hit 0x50 | we,addr,data | reg0 |
| 099 | `l08_ex099` | MMIO map hit 0x50 | we,addr,data | reg0 |
| 100 | `l08_ex100` | MMIO map hit 0x50 | we,addr,data | reg0 |

See [how to run](../../tools/how-to-run.md).
