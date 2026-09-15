# Level 03 — Sequential: flops, counters, shifters

**Answers:** [ANSWERS.md](ANSWERS.md) (why this RTL, clock, when it fails).

**I/O law:** q updates on posedge clk. Reset first.

**Tools:** Icarus (`./scripts/run_icarus.sh rtl/ex001.v`), Verilator, Wafer lab `blink` when the header says so.

## How to write these

1. List ports. Mark each as input (stimulus) or output (result).
2. Decide combo (`assign` / `always @(*)`) vs sequential (`always @(posedge clk)`).
3. Write the Boolean or the flop update. That *is* the I/O relation.
4. Reset sequential logic. X on `q` at time 0 is not a bug in Icarus — it is uninitialized.

## Catalog (100 examples)

| # | Module | Title | Inputs | Outputs |
|---|---|---|---|---|
| 001 | `l03_ex001` | D flip-flop async reset | clk, rst, d | q |
| 002 | `l03_ex002` | DFF with enable | clk,rst,en,d | q |
| 003 | `l03_ex003` | T flip-flop | clk,rst,t | q |
| 004 | `l03_ex004` | 8-bit up counter (Wafer blinker) | clk,rst | led[7:0] |
| 005 | `l03_ex005` | Up/down counter 8 | clk,rst,up | q |
| 006 | `l03_ex006` | Mod-10 counter (BCD digit) | clk,rst | q[3:0] |
| 007 | `l03_ex007` | Shift register left 8 | clk,rst,din | q |
| 008 | `l03_ex008` | PISO (parallel in serial out) | clk,rst,load,p[7:0] | s |
| 009 | `l03_ex009` | SIPO (serial in parallel out) | clk,rst,din | q[7:0] |
| 010 | `l03_ex010` | Ring counter 4 | clk,rst | q[3:0] |
| 011 | `l03_ex011` | Johnson counter 4 | clk,rst | q |
| 012 | `l03_ex012` | Clock enable divider /2 | clk,rst | clk_div |
| 013 | `l03_ex013` | Two-FF synchronizer | clk,rst, async_in | sync |
| 014 | `l03_ex014` | Register with load and clear | clk,rst,load,clr,d[7:0] | q |
| 015 | `l03_ex015` | PWM 8-bit comparator | clk,rst, duty[7:0] | pwm |
| 016 | `l03_ex016` | 2-bit counter drill | clk,rst,... | q |
| 017 | `l03_ex017` | 3-bit shift-left drill | clk,rst,... | q |
| 018 | `l03_ex018` | 4-bit register drill | clk,rst,... | q |
| 019 | `l03_ex019` | 5-bit counter drill | clk,rst,... | q |
| 020 | `l03_ex020` | 6-bit shift-left drill | clk,rst,... | q |
| 021 | `l03_ex021` | 7-bit register drill | clk,rst,... | q |
| 022 | `l03_ex022` | 8-bit counter drill | clk,rst,... | q |
| 023 | `l03_ex023` | 9-bit shift-left drill | clk,rst,... | q |
| 024 | `l03_ex024` | 2-bit register drill | clk,rst,... | q |
| 025 | `l03_ex025` | 3-bit counter drill | clk,rst,... | q |
| 026 | `l03_ex026` | 4-bit shift-left drill | clk,rst,... | q |
| 027 | `l03_ex027` | 5-bit register drill | clk,rst,... | q |
| 028 | `l03_ex028` | 6-bit counter drill | clk,rst,... | q |
| 029 | `l03_ex029` | 7-bit shift-left drill | clk,rst,... | q |
| 030 | `l03_ex030` | 8-bit register drill | clk,rst,... | q |
| 031 | `l03_ex031` | 9-bit counter drill | clk,rst,... | q |
| 032 | `l03_ex032` | 2-bit shift-left drill | clk,rst,... | q |
| 033 | `l03_ex033` | 3-bit register drill | clk,rst,... | q |
| 034 | `l03_ex034` | 4-bit counter drill | clk,rst,... | q |
| 035 | `l03_ex035` | 5-bit shift-left drill | clk,rst,... | q |
| 036 | `l03_ex036` | 6-bit register drill | clk,rst,... | q |
| 037 | `l03_ex037` | 7-bit counter drill | clk,rst,... | q |
| 038 | `l03_ex038` | 8-bit shift-left drill | clk,rst,... | q |
| 039 | `l03_ex039` | 9-bit register drill | clk,rst,... | q |
| 040 | `l03_ex040` | 2-bit counter drill | clk,rst,... | q |
| 041 | `l03_ex041` | 3-bit shift-left drill | clk,rst,... | q |
| 042 | `l03_ex042` | 4-bit register drill | clk,rst,... | q |
| 043 | `l03_ex043` | 5-bit counter drill | clk,rst,... | q |
| 044 | `l03_ex044` | 6-bit shift-left drill | clk,rst,... | q |
| 045 | `l03_ex045` | 7-bit register drill | clk,rst,... | q |
| 046 | `l03_ex046` | 8-bit counter drill | clk,rst,... | q |
| 047 | `l03_ex047` | 9-bit shift-left drill | clk,rst,... | q |
| 048 | `l03_ex048` | 2-bit register drill | clk,rst,... | q |
| 049 | `l03_ex049` | 3-bit counter drill | clk,rst,... | q |
| 050 | `l03_ex050` | 4-bit shift-left drill | clk,rst,... | q |
| 051 | `l03_ex051` | 5-bit register drill | clk,rst,... | q |
| 052 | `l03_ex052` | 6-bit counter drill | clk,rst,... | q |
| 053 | `l03_ex053` | 7-bit shift-left drill | clk,rst,... | q |
| 054 | `l03_ex054` | 8-bit register drill | clk,rst,... | q |
| 055 | `l03_ex055` | 9-bit counter drill | clk,rst,... | q |
| 056 | `l03_ex056` | 2-bit shift-left drill | clk,rst,... | q |
| 057 | `l03_ex057` | 3-bit register drill | clk,rst,... | q |
| 058 | `l03_ex058` | 4-bit counter drill | clk,rst,... | q |
| 059 | `l03_ex059` | 5-bit shift-left drill | clk,rst,... | q |
| 060 | `l03_ex060` | 6-bit register drill | clk,rst,... | q |
| 061 | `l03_ex061` | 7-bit counter drill | clk,rst,... | q |
| 062 | `l03_ex062` | 8-bit shift-left drill | clk,rst,... | q |
| 063 | `l03_ex063` | 9-bit register drill | clk,rst,... | q |
| 064 | `l03_ex064` | 2-bit counter drill | clk,rst,... | q |
| 065 | `l03_ex065` | 3-bit shift-left drill | clk,rst,... | q |
| 066 | `l03_ex066` | 4-bit register drill | clk,rst,... | q |
| 067 | `l03_ex067` | 5-bit counter drill | clk,rst,... | q |
| 068 | `l03_ex068` | 6-bit shift-left drill | clk,rst,... | q |
| 069 | `l03_ex069` | 7-bit register drill | clk,rst,... | q |
| 070 | `l03_ex070` | 8-bit counter drill | clk,rst,... | q |
| 071 | `l03_ex071` | 9-bit shift-left drill | clk,rst,... | q |
| 072 | `l03_ex072` | 2-bit register drill | clk,rst,... | q |
| 073 | `l03_ex073` | 3-bit counter drill | clk,rst,... | q |
| 074 | `l03_ex074` | 4-bit shift-left drill | clk,rst,... | q |
| 075 | `l03_ex075` | 5-bit register drill | clk,rst,... | q |
| 076 | `l03_ex076` | 6-bit counter drill | clk,rst,... | q |
| 077 | `l03_ex077` | 7-bit shift-left drill | clk,rst,... | q |
| 078 | `l03_ex078` | 8-bit register drill | clk,rst,... | q |
| 079 | `l03_ex079` | 9-bit counter drill | clk,rst,... | q |
| 080 | `l03_ex080` | 2-bit shift-left drill | clk,rst,... | q |
| 081 | `l03_ex081` | 3-bit register drill | clk,rst,... | q |
| 082 | `l03_ex082` | 4-bit counter drill | clk,rst,... | q |
| 083 | `l03_ex083` | 5-bit shift-left drill | clk,rst,... | q |
| 084 | `l03_ex084` | 6-bit register drill | clk,rst,... | q |
| 085 | `l03_ex085` | 7-bit counter drill | clk,rst,... | q |
| 086 | `l03_ex086` | 8-bit shift-left drill | clk,rst,... | q |
| 087 | `l03_ex087` | 9-bit register drill | clk,rst,... | q |
| 088 | `l03_ex088` | 2-bit counter drill | clk,rst,... | q |
| 089 | `l03_ex089` | 3-bit shift-left drill | clk,rst,... | q |
| 090 | `l03_ex090` | 4-bit register drill | clk,rst,... | q |
| 091 | `l03_ex091` | 5-bit counter drill | clk,rst,... | q |
| 092 | `l03_ex092` | 6-bit shift-left drill | clk,rst,... | q |
| 093 | `l03_ex093` | 7-bit register drill | clk,rst,... | q |
| 094 | `l03_ex094` | 8-bit counter drill | clk,rst,... | q |
| 095 | `l03_ex095` | 9-bit shift-left drill | clk,rst,... | q |
| 096 | `l03_ex096` | 2-bit register drill | clk,rst,... | q |
| 097 | `l03_ex097` | 3-bit counter drill | clk,rst,... | q |
| 098 | `l03_ex098` | 4-bit shift-left drill | clk,rst,... | q |
| 099 | `l03_ex099` | 5-bit register drill | clk,rst,... | q |
| 100 | `l03_ex100` | 6-bit counter drill | clk,rst,... | q |

See [how to run](../../tools/how-to-run.md).
