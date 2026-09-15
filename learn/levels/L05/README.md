# Level 05 — Memory, register file, FIFO

**Answers:** [ANSWERS.md](ANSWERS.md) (why this RTL, clock, when it fails).

**I/O law:** we + addr + wdata → rdata later. Pointers wrap.

**Tools:** Icarus (`./scripts/run_icarus.sh rtl/ex001.v`), Verilator, Wafer lab `wishbone` when the header says so.

## How to write these

1. List ports. Mark each as input (stimulus) or output (result).
2. Decide combo (`assign` / `always @(*)`) vs sequential (`always @(posedge clk)`).
3. Write the Boolean or the flop update. That *is* the I/O relation.
4. Reset sequential logic. X on `q` at time 0 is not a bug in Icarus — it is uninitialized.

## Catalog (100 examples)

| # | Module | Title | Inputs | Outputs |
|---|---|---|---|---|
| 001 | `l05_ex001` | 16x8 single-port RAM | clk, we, addr, wdata | rdata |
| 002 | `l05_ex002` | Register file 8x8 1W2R | clk, we, wa, ra1, ra2, wd | rd1,rd2 |
| 003 | `l05_ex003` | Sync FIFO 8x8 | clk,rst, wr, rd, wdata | rdata, empty, full |
| 004 | `l05_ex004` | ROM 8-entry (boot vectors) | addr[2:0] | data[15:0] |
| 005 | `l05_ex005` | Stack LIFO 8x8 | clk,rst, push, pop, wdata | rdata, empty |
| 006 | `l05_ex006` | 4x8 RAM drill | clk,we,addr,wdata | rdata |
| 007 | `l05_ex007` | 5x8 RAM drill | clk,we,addr,wdata | rdata |
| 008 | `l05_ex008` | 6x8 RAM drill | clk,we,addr,wdata | rdata |
| 009 | `l05_ex009` | 7x8 RAM drill | clk,we,addr,wdata | rdata |
| 010 | `l05_ex010` | 8x8 RAM drill | clk,we,addr,wdata | rdata |
| 011 | `l05_ex011` | 4x8 RAM drill | clk,we,addr,wdata | rdata |
| 012 | `l05_ex012` | 5x8 RAM drill | clk,we,addr,wdata | rdata |
| 013 | `l05_ex013` | 6x8 RAM drill | clk,we,addr,wdata | rdata |
| 014 | `l05_ex014` | 7x8 RAM drill | clk,we,addr,wdata | rdata |
| 015 | `l05_ex015` | 8x8 RAM drill | clk,we,addr,wdata | rdata |
| 016 | `l05_ex016` | 4x8 RAM drill | clk,we,addr,wdata | rdata |
| 017 | `l05_ex017` | 5x8 RAM drill | clk,we,addr,wdata | rdata |
| 018 | `l05_ex018` | 6x8 RAM drill | clk,we,addr,wdata | rdata |
| 019 | `l05_ex019` | 7x8 RAM drill | clk,we,addr,wdata | rdata |
| 020 | `l05_ex020` | 8x8 RAM drill | clk,we,addr,wdata | rdata |
| 021 | `l05_ex021` | 4x8 RAM drill | clk,we,addr,wdata | rdata |
| 022 | `l05_ex022` | 5x8 RAM drill | clk,we,addr,wdata | rdata |
| 023 | `l05_ex023` | 6x8 RAM drill | clk,we,addr,wdata | rdata |
| 024 | `l05_ex024` | 7x8 RAM drill | clk,we,addr,wdata | rdata |
| 025 | `l05_ex025` | 8x8 RAM drill | clk,we,addr,wdata | rdata |
| 026 | `l05_ex026` | 4x8 RAM drill | clk,we,addr,wdata | rdata |
| 027 | `l05_ex027` | 5x8 RAM drill | clk,we,addr,wdata | rdata |
| 028 | `l05_ex028` | 6x8 RAM drill | clk,we,addr,wdata | rdata |
| 029 | `l05_ex029` | 7x8 RAM drill | clk,we,addr,wdata | rdata |
| 030 | `l05_ex030` | 8x8 RAM drill | clk,we,addr,wdata | rdata |
| 031 | `l05_ex031` | 4x8 RAM drill | clk,we,addr,wdata | rdata |
| 032 | `l05_ex032` | 5x8 RAM drill | clk,we,addr,wdata | rdata |
| 033 | `l05_ex033` | 6x8 RAM drill | clk,we,addr,wdata | rdata |
| 034 | `l05_ex034` | 7x8 RAM drill | clk,we,addr,wdata | rdata |
| 035 | `l05_ex035` | 8x8 RAM drill | clk,we,addr,wdata | rdata |
| 036 | `l05_ex036` | 4x8 RAM drill | clk,we,addr,wdata | rdata |
| 037 | `l05_ex037` | 5x8 RAM drill | clk,we,addr,wdata | rdata |
| 038 | `l05_ex038` | 6x8 RAM drill | clk,we,addr,wdata | rdata |
| 039 | `l05_ex039` | 7x8 RAM drill | clk,we,addr,wdata | rdata |
| 040 | `l05_ex040` | 8x8 RAM drill | clk,we,addr,wdata | rdata |
| 041 | `l05_ex041` | 4x8 RAM drill | clk,we,addr,wdata | rdata |
| 042 | `l05_ex042` | 5x8 RAM drill | clk,we,addr,wdata | rdata |
| 043 | `l05_ex043` | 6x8 RAM drill | clk,we,addr,wdata | rdata |
| 044 | `l05_ex044` | 7x8 RAM drill | clk,we,addr,wdata | rdata |
| 045 | `l05_ex045` | 8x8 RAM drill | clk,we,addr,wdata | rdata |
| 046 | `l05_ex046` | 4x8 RAM drill | clk,we,addr,wdata | rdata |
| 047 | `l05_ex047` | 5x8 RAM drill | clk,we,addr,wdata | rdata |
| 048 | `l05_ex048` | 6x8 RAM drill | clk,we,addr,wdata | rdata |
| 049 | `l05_ex049` | 7x8 RAM drill | clk,we,addr,wdata | rdata |
| 050 | `l05_ex050` | 8x8 RAM drill | clk,we,addr,wdata | rdata |
| 051 | `l05_ex051` | 4x8 RAM drill | clk,we,addr,wdata | rdata |
| 052 | `l05_ex052` | 5x8 RAM drill | clk,we,addr,wdata | rdata |
| 053 | `l05_ex053` | 6x8 RAM drill | clk,we,addr,wdata | rdata |
| 054 | `l05_ex054` | 7x8 RAM drill | clk,we,addr,wdata | rdata |
| 055 | `l05_ex055` | 8x8 RAM drill | clk,we,addr,wdata | rdata |
| 056 | `l05_ex056` | 4x8 RAM drill | clk,we,addr,wdata | rdata |
| 057 | `l05_ex057` | 5x8 RAM drill | clk,we,addr,wdata | rdata |
| 058 | `l05_ex058` | 6x8 RAM drill | clk,we,addr,wdata | rdata |
| 059 | `l05_ex059` | 7x8 RAM drill | clk,we,addr,wdata | rdata |
| 060 | `l05_ex060` | 8x8 RAM drill | clk,we,addr,wdata | rdata |
| 061 | `l05_ex061` | 4x8 RAM drill | clk,we,addr,wdata | rdata |
| 062 | `l05_ex062` | 5x8 RAM drill | clk,we,addr,wdata | rdata |
| 063 | `l05_ex063` | 6x8 RAM drill | clk,we,addr,wdata | rdata |
| 064 | `l05_ex064` | 7x8 RAM drill | clk,we,addr,wdata | rdata |
| 065 | `l05_ex065` | 8x8 RAM drill | clk,we,addr,wdata | rdata |
| 066 | `l05_ex066` | 4x8 RAM drill | clk,we,addr,wdata | rdata |
| 067 | `l05_ex067` | 5x8 RAM drill | clk,we,addr,wdata | rdata |
| 068 | `l05_ex068` | 6x8 RAM drill | clk,we,addr,wdata | rdata |
| 069 | `l05_ex069` | 7x8 RAM drill | clk,we,addr,wdata | rdata |
| 070 | `l05_ex070` | 8x8 RAM drill | clk,we,addr,wdata | rdata |
| 071 | `l05_ex071` | 4x8 RAM drill | clk,we,addr,wdata | rdata |
| 072 | `l05_ex072` | 5x8 RAM drill | clk,we,addr,wdata | rdata |
| 073 | `l05_ex073` | 6x8 RAM drill | clk,we,addr,wdata | rdata |
| 074 | `l05_ex074` | 7x8 RAM drill | clk,we,addr,wdata | rdata |
| 075 | `l05_ex075` | 8x8 RAM drill | clk,we,addr,wdata | rdata |
| 076 | `l05_ex076` | 4x8 RAM drill | clk,we,addr,wdata | rdata |
| 077 | `l05_ex077` | 5x8 RAM drill | clk,we,addr,wdata | rdata |
| 078 | `l05_ex078` | 6x8 RAM drill | clk,we,addr,wdata | rdata |
| 079 | `l05_ex079` | 7x8 RAM drill | clk,we,addr,wdata | rdata |
| 080 | `l05_ex080` | 8x8 RAM drill | clk,we,addr,wdata | rdata |
| 081 | `l05_ex081` | 4x8 RAM drill | clk,we,addr,wdata | rdata |
| 082 | `l05_ex082` | 5x8 RAM drill | clk,we,addr,wdata | rdata |
| 083 | `l05_ex083` | 6x8 RAM drill | clk,we,addr,wdata | rdata |
| 084 | `l05_ex084` | 7x8 RAM drill | clk,we,addr,wdata | rdata |
| 085 | `l05_ex085` | 8x8 RAM drill | clk,we,addr,wdata | rdata |
| 086 | `l05_ex086` | 4x8 RAM drill | clk,we,addr,wdata | rdata |
| 087 | `l05_ex087` | 5x8 RAM drill | clk,we,addr,wdata | rdata |
| 088 | `l05_ex088` | 6x8 RAM drill | clk,we,addr,wdata | rdata |
| 089 | `l05_ex089` | 7x8 RAM drill | clk,we,addr,wdata | rdata |
| 090 | `l05_ex090` | 8x8 RAM drill | clk,we,addr,wdata | rdata |
| 091 | `l05_ex091` | 4x8 RAM drill | clk,we,addr,wdata | rdata |
| 092 | `l05_ex092` | 5x8 RAM drill | clk,we,addr,wdata | rdata |
| 093 | `l05_ex093` | 6x8 RAM drill | clk,we,addr,wdata | rdata |
| 094 | `l05_ex094` | 7x8 RAM drill | clk,we,addr,wdata | rdata |
| 095 | `l05_ex095` | 8x8 RAM drill | clk,we,addr,wdata | rdata |
| 096 | `l05_ex096` | 4x8 RAM drill | clk,we,addr,wdata | rdata |
| 097 | `l05_ex097` | 5x8 RAM drill | clk,we,addr,wdata | rdata |
| 098 | `l05_ex098` | 6x8 RAM drill | clk,we,addr,wdata | rdata |
| 099 | `l05_ex099` | 7x8 RAM drill | clk,we,addr,wdata | rdata |
| 100 | `l05_ex100` | 8x8 RAM drill | clk,we,addr,wdata | rdata |

See [how to run](../../tools/how-to-run.md).
