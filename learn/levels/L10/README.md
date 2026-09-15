# Level 10 — Advanced SystemVerilog SoC tiles

**Answers:** [ANSWERS.md](ANSWERS.md) (why this RTL, clock, when it fails).

**I/O law:** Parameters, generate-like unrolls, assertions in TB.

**Tools:** Icarus (`./scripts/run_icarus.sh rtl/ex001.v`), Verilator, Wafer lab `no` when the header says so.

## How to write these

1. List ports. Mark each as input (stimulus) or output (result).
2. Decide combo (`assign` / `always @(*)`) vs sequential (`always @(posedge clk)`).
3. Write the Boolean or the flop update. That *is* the I/O relation.
4. Reset sequential logic. X on `q` at time 0 is not a bug in Icarus — it is uninitialized.

## Catalog (100 examples)

| # | Module | Title | Inputs | Outputs |
|---|---|---|---|---|
| 001 | `l10_ex001` | Parameterized adder (WIDTH) | a,b | s |
| 002 | `l10_ex002` | RV32I ALU slice (ADD/AND/OR/XOR/SLT) | op,a,b [31:0] | y |
| 003 | `l10_ex003` | Simple direct-mapped cache tag check | clk,rst, we, addr, wdata | hit, rdata |
| 004 | `l10_ex004` | Scoreboard 4-entry busy bits | clk,rst, set, clr, idx | busy_vec |
| 005 | `l10_ex005` | SoC stub: CPU acc + UART MMIO + GPIO | clk,rst | gpio, uart_char, uart_stb |
| 006 | `l10_ex006` | Param pipeline XOR W=4 | a,b | y |
| 007 | `l10_ex007` | Param pipeline XOR W=5 | a,b | y |
| 008 | `l10_ex008` | Param pipeline XOR W=6 | a,b | y |
| 009 | `l10_ex009` | Param pipeline XOR W=7 | a,b | y |
| 010 | `l10_ex010` | Param pipeline XOR W=8 | a,b | y |
| 011 | `l10_ex011` | Param pipeline XOR W=9 | a,b | y |
| 012 | `l10_ex012` | Param pipeline XOR W=10 | a,b | y |
| 013 | `l10_ex013` | Param pipeline XOR W=11 | a,b | y |
| 014 | `l10_ex014` | Param pipeline XOR W=12 | a,b | y |
| 015 | `l10_ex015` | Param pipeline XOR W=13 | a,b | y |
| 016 | `l10_ex016` | Param pipeline XOR W=14 | a,b | y |
| 017 | `l10_ex017` | Param pipeline XOR W=15 | a,b | y |
| 018 | `l10_ex018` | Param pipeline XOR W=4 | a,b | y |
| 019 | `l10_ex019` | Param pipeline XOR W=5 | a,b | y |
| 020 | `l10_ex020` | Param pipeline XOR W=6 | a,b | y |
| 021 | `l10_ex021` | Param pipeline XOR W=7 | a,b | y |
| 022 | `l10_ex022` | Param pipeline XOR W=8 | a,b | y |
| 023 | `l10_ex023` | Param pipeline XOR W=9 | a,b | y |
| 024 | `l10_ex024` | Param pipeline XOR W=10 | a,b | y |
| 025 | `l10_ex025` | Param pipeline XOR W=11 | a,b | y |
| 026 | `l10_ex026` | Param pipeline XOR W=12 | a,b | y |
| 027 | `l10_ex027` | Param pipeline XOR W=13 | a,b | y |
| 028 | `l10_ex028` | Param pipeline XOR W=14 | a,b | y |
| 029 | `l10_ex029` | Param pipeline XOR W=15 | a,b | y |
| 030 | `l10_ex030` | Param pipeline XOR W=4 | a,b | y |
| 031 | `l10_ex031` | Param pipeline XOR W=5 | a,b | y |
| 032 | `l10_ex032` | Param pipeline XOR W=6 | a,b | y |
| 033 | `l10_ex033` | Param pipeline XOR W=7 | a,b | y |
| 034 | `l10_ex034` | Param pipeline XOR W=8 | a,b | y |
| 035 | `l10_ex035` | Param pipeline XOR W=9 | a,b | y |
| 036 | `l10_ex036` | Param pipeline XOR W=10 | a,b | y |
| 037 | `l10_ex037` | Param pipeline XOR W=11 | a,b | y |
| 038 | `l10_ex038` | Param pipeline XOR W=12 | a,b | y |
| 039 | `l10_ex039` | Param pipeline XOR W=13 | a,b | y |
| 040 | `l10_ex040` | Param pipeline XOR W=14 | a,b | y |
| 041 | `l10_ex041` | Param pipeline XOR W=15 | a,b | y |
| 042 | `l10_ex042` | Param pipeline XOR W=4 | a,b | y |
| 043 | `l10_ex043` | Param pipeline XOR W=5 | a,b | y |
| 044 | `l10_ex044` | Param pipeline XOR W=6 | a,b | y |
| 045 | `l10_ex045` | Param pipeline XOR W=7 | a,b | y |
| 046 | `l10_ex046` | Param pipeline XOR W=8 | a,b | y |
| 047 | `l10_ex047` | Param pipeline XOR W=9 | a,b | y |
| 048 | `l10_ex048` | Param pipeline XOR W=10 | a,b | y |
| 049 | `l10_ex049` | Param pipeline XOR W=11 | a,b | y |
| 050 | `l10_ex050` | Param pipeline XOR W=12 | a,b | y |
| 051 | `l10_ex051` | Param pipeline XOR W=13 | a,b | y |
| 052 | `l10_ex052` | Param pipeline XOR W=14 | a,b | y |
| 053 | `l10_ex053` | Param pipeline XOR W=15 | a,b | y |
| 054 | `l10_ex054` | Param pipeline XOR W=4 | a,b | y |
| 055 | `l10_ex055` | Param pipeline XOR W=5 | a,b | y |
| 056 | `l10_ex056` | Param pipeline XOR W=6 | a,b | y |
| 057 | `l10_ex057` | Param pipeline XOR W=7 | a,b | y |
| 058 | `l10_ex058` | Param pipeline XOR W=8 | a,b | y |
| 059 | `l10_ex059` | Param pipeline XOR W=9 | a,b | y |
| 060 | `l10_ex060` | Param pipeline XOR W=10 | a,b | y |
| 061 | `l10_ex061` | Param pipeline XOR W=11 | a,b | y |
| 062 | `l10_ex062` | Param pipeline XOR W=12 | a,b | y |
| 063 | `l10_ex063` | Param pipeline XOR W=13 | a,b | y |
| 064 | `l10_ex064` | Param pipeline XOR W=14 | a,b | y |
| 065 | `l10_ex065` | Param pipeline XOR W=15 | a,b | y |
| 066 | `l10_ex066` | Param pipeline XOR W=4 | a,b | y |
| 067 | `l10_ex067` | Param pipeline XOR W=5 | a,b | y |
| 068 | `l10_ex068` | Param pipeline XOR W=6 | a,b | y |
| 069 | `l10_ex069` | Param pipeline XOR W=7 | a,b | y |
| 070 | `l10_ex070` | Param pipeline XOR W=8 | a,b | y |
| 071 | `l10_ex071` | Param pipeline XOR W=9 | a,b | y |
| 072 | `l10_ex072` | Param pipeline XOR W=10 | a,b | y |
| 073 | `l10_ex073` | Param pipeline XOR W=11 | a,b | y |
| 074 | `l10_ex074` | Param pipeline XOR W=12 | a,b | y |
| 075 | `l10_ex075` | Param pipeline XOR W=13 | a,b | y |
| 076 | `l10_ex076` | Param pipeline XOR W=14 | a,b | y |
| 077 | `l10_ex077` | Param pipeline XOR W=15 | a,b | y |
| 078 | `l10_ex078` | Param pipeline XOR W=4 | a,b | y |
| 079 | `l10_ex079` | Param pipeline XOR W=5 | a,b | y |
| 080 | `l10_ex080` | Param pipeline XOR W=6 | a,b | y |
| 081 | `l10_ex081` | Param pipeline XOR W=7 | a,b | y |
| 082 | `l10_ex082` | Param pipeline XOR W=8 | a,b | y |
| 083 | `l10_ex083` | Param pipeline XOR W=9 | a,b | y |
| 084 | `l10_ex084` | Param pipeline XOR W=10 | a,b | y |
| 085 | `l10_ex085` | Param pipeline XOR W=11 | a,b | y |
| 086 | `l10_ex086` | Param pipeline XOR W=12 | a,b | y |
| 087 | `l10_ex087` | Param pipeline XOR W=13 | a,b | y |
| 088 | `l10_ex088` | Param pipeline XOR W=14 | a,b | y |
| 089 | `l10_ex089` | Param pipeline XOR W=15 | a,b | y |
| 090 | `l10_ex090` | Param pipeline XOR W=4 | a,b | y |
| 091 | `l10_ex091` | Param pipeline XOR W=5 | a,b | y |
| 092 | `l10_ex092` | Param pipeline XOR W=6 | a,b | y |
| 093 | `l10_ex093` | Param pipeline XOR W=7 | a,b | y |
| 094 | `l10_ex094` | Param pipeline XOR W=8 | a,b | y |
| 095 | `l10_ex095` | Param pipeline XOR W=9 | a,b | y |
| 096 | `l10_ex096` | Param pipeline XOR W=10 | a,b | y |
| 097 | `l10_ex097` | Param pipeline XOR W=11 | a,b | y |
| 098 | `l10_ex098` | Param pipeline XOR W=12 | a,b | y |
| 099 | `l10_ex099` | Param pipeline XOR W=13 | a,b | y |
| 100 | `l10_ex100` | Param pipeline XOR W=14 | a,b | y |

See [how to run](../../tools/how-to-run.md).
