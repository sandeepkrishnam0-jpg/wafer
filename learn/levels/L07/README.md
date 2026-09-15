# Level 07 — CPU datapath and tiny cores

**Answers:** [ANSWERS.md](ANSWERS.md) (why this RTL, clock, when it fails).

**I/O law:** IR bits select ALU/RF/mem. PC is a flop.

**Tools:** Icarus (`./scripts/run_icarus.sh rtl/ex001.v`), Verilator, Wafer lab `pico` when the header says so.

## How to write these

1. List ports. Mark each as input (stimulus) or output (result).
2. Decide combo (`assign` / `always @(*)`) vs sequential (`always @(posedge clk)`).
3. Write the Boolean or the flop update. That *is* the I/O relation.
4. Reset sequential logic. X on `q` at time 0 is not a bug in Icarus — it is uninitialized.

## Catalog (100 examples)

| # | Module | Title | Inputs | Outputs |
|---|---|---|---|---|
| 001 | `l07_ex001` | 4-bit PC + increment | clk,rst, load, tgt | pc |
| 002 | `l07_ex002` | Instruction decode Pico-like | ir[15:0] | op,rd,rs,rt,imm |
| 003 | `l07_ex003` | ALU + writeback (one issue) | clk,rst, we, op, a, b | y |
| 004 | `l07_ex004` | Tiny 3-instruction CPU (LDI/ADD/OUT) | clk,rst | gpio, pc |
| 005 | `l07_ex005` | Accumulator PC-less drill init=1 | clk,rst | acc |
| 006 | `l07_ex006` | Accumulator PC-less drill init=4 | clk,rst | acc |
| 007 | `l07_ex007` | Accumulator PC-less drill init=7 | clk,rst | acc |
| 008 | `l07_ex008` | Accumulator PC-less drill init=10 | clk,rst | acc |
| 009 | `l07_ex009` | Accumulator PC-less drill init=13 | clk,rst | acc |
| 010 | `l07_ex010` | Accumulator PC-less drill init=16 | clk,rst | acc |
| 011 | `l07_ex011` | Accumulator PC-less drill init=19 | clk,rst | acc |
| 012 | `l07_ex012` | Accumulator PC-less drill init=22 | clk,rst | acc |
| 013 | `l07_ex013` | Accumulator PC-less drill init=25 | clk,rst | acc |
| 014 | `l07_ex014` | Accumulator PC-less drill init=28 | clk,rst | acc |
| 015 | `l07_ex015` | Accumulator PC-less drill init=31 | clk,rst | acc |
| 016 | `l07_ex016` | Accumulator PC-less drill init=34 | clk,rst | acc |
| 017 | `l07_ex017` | Accumulator PC-less drill init=37 | clk,rst | acc |
| 018 | `l07_ex018` | Accumulator PC-less drill init=40 | clk,rst | acc |
| 019 | `l07_ex019` | Accumulator PC-less drill init=43 | clk,rst | acc |
| 020 | `l07_ex020` | Accumulator PC-less drill init=46 | clk,rst | acc |
| 021 | `l07_ex021` | Accumulator PC-less drill init=49 | clk,rst | acc |
| 022 | `l07_ex022` | Accumulator PC-less drill init=52 | clk,rst | acc |
| 023 | `l07_ex023` | Accumulator PC-less drill init=55 | clk,rst | acc |
| 024 | `l07_ex024` | Accumulator PC-less drill init=58 | clk,rst | acc |
| 025 | `l07_ex025` | Accumulator PC-less drill init=61 | clk,rst | acc |
| 026 | `l07_ex026` | Accumulator PC-less drill init=64 | clk,rst | acc |
| 027 | `l07_ex027` | Accumulator PC-less drill init=67 | clk,rst | acc |
| 028 | `l07_ex028` | Accumulator PC-less drill init=70 | clk,rst | acc |
| 029 | `l07_ex029` | Accumulator PC-less drill init=73 | clk,rst | acc |
| 030 | `l07_ex030` | Accumulator PC-less drill init=76 | clk,rst | acc |
| 031 | `l07_ex031` | Accumulator PC-less drill init=79 | clk,rst | acc |
| 032 | `l07_ex032` | Accumulator PC-less drill init=82 | clk,rst | acc |
| 033 | `l07_ex033` | Accumulator PC-less drill init=85 | clk,rst | acc |
| 034 | `l07_ex034` | Accumulator PC-less drill init=88 | clk,rst | acc |
| 035 | `l07_ex035` | Accumulator PC-less drill init=91 | clk,rst | acc |
| 036 | `l07_ex036` | Accumulator PC-less drill init=94 | clk,rst | acc |
| 037 | `l07_ex037` | Accumulator PC-less drill init=97 | clk,rst | acc |
| 038 | `l07_ex038` | Accumulator PC-less drill init=100 | clk,rst | acc |
| 039 | `l07_ex039` | Accumulator PC-less drill init=103 | clk,rst | acc |
| 040 | `l07_ex040` | Accumulator PC-less drill init=106 | clk,rst | acc |
| 041 | `l07_ex041` | Accumulator PC-less drill init=109 | clk,rst | acc |
| 042 | `l07_ex042` | Accumulator PC-less drill init=112 | clk,rst | acc |
| 043 | `l07_ex043` | Accumulator PC-less drill init=115 | clk,rst | acc |
| 044 | `l07_ex044` | Accumulator PC-less drill init=118 | clk,rst | acc |
| 045 | `l07_ex045` | Accumulator PC-less drill init=121 | clk,rst | acc |
| 046 | `l07_ex046` | Accumulator PC-less drill init=124 | clk,rst | acc |
| 047 | `l07_ex047` | Accumulator PC-less drill init=127 | clk,rst | acc |
| 048 | `l07_ex048` | Accumulator PC-less drill init=130 | clk,rst | acc |
| 049 | `l07_ex049` | Accumulator PC-less drill init=133 | clk,rst | acc |
| 050 | `l07_ex050` | Accumulator PC-less drill init=136 | clk,rst | acc |
| 051 | `l07_ex051` | Accumulator PC-less drill init=139 | clk,rst | acc |
| 052 | `l07_ex052` | Accumulator PC-less drill init=142 | clk,rst | acc |
| 053 | `l07_ex053` | Accumulator PC-less drill init=145 | clk,rst | acc |
| 054 | `l07_ex054` | Accumulator PC-less drill init=148 | clk,rst | acc |
| 055 | `l07_ex055` | Accumulator PC-less drill init=151 | clk,rst | acc |
| 056 | `l07_ex056` | Accumulator PC-less drill init=154 | clk,rst | acc |
| 057 | `l07_ex057` | Accumulator PC-less drill init=157 | clk,rst | acc |
| 058 | `l07_ex058` | Accumulator PC-less drill init=160 | clk,rst | acc |
| 059 | `l07_ex059` | Accumulator PC-less drill init=163 | clk,rst | acc |
| 060 | `l07_ex060` | Accumulator PC-less drill init=166 | clk,rst | acc |
| 061 | `l07_ex061` | Accumulator PC-less drill init=169 | clk,rst | acc |
| 062 | `l07_ex062` | Accumulator PC-less drill init=172 | clk,rst | acc |
| 063 | `l07_ex063` | Accumulator PC-less drill init=175 | clk,rst | acc |
| 064 | `l07_ex064` | Accumulator PC-less drill init=178 | clk,rst | acc |
| 065 | `l07_ex065` | Accumulator PC-less drill init=181 | clk,rst | acc |
| 066 | `l07_ex066` | Accumulator PC-less drill init=184 | clk,rst | acc |
| 067 | `l07_ex067` | Accumulator PC-less drill init=187 | clk,rst | acc |
| 068 | `l07_ex068` | Accumulator PC-less drill init=190 | clk,rst | acc |
| 069 | `l07_ex069` | Accumulator PC-less drill init=193 | clk,rst | acc |
| 070 | `l07_ex070` | Accumulator PC-less drill init=196 | clk,rst | acc |
| 071 | `l07_ex071` | Accumulator PC-less drill init=199 | clk,rst | acc |
| 072 | `l07_ex072` | Accumulator PC-less drill init=202 | clk,rst | acc |
| 073 | `l07_ex073` | Accumulator PC-less drill init=205 | clk,rst | acc |
| 074 | `l07_ex074` | Accumulator PC-less drill init=208 | clk,rst | acc |
| 075 | `l07_ex075` | Accumulator PC-less drill init=211 | clk,rst | acc |
| 076 | `l07_ex076` | Accumulator PC-less drill init=214 | clk,rst | acc |
| 077 | `l07_ex077` | Accumulator PC-less drill init=217 | clk,rst | acc |
| 078 | `l07_ex078` | Accumulator PC-less drill init=220 | clk,rst | acc |
| 079 | `l07_ex079` | Accumulator PC-less drill init=223 | clk,rst | acc |
| 080 | `l07_ex080` | Accumulator PC-less drill init=226 | clk,rst | acc |
| 081 | `l07_ex081` | Accumulator PC-less drill init=229 | clk,rst | acc |
| 082 | `l07_ex082` | Accumulator PC-less drill init=232 | clk,rst | acc |
| 083 | `l07_ex083` | Accumulator PC-less drill init=235 | clk,rst | acc |
| 084 | `l07_ex084` | Accumulator PC-less drill init=238 | clk,rst | acc |
| 085 | `l07_ex085` | Accumulator PC-less drill init=241 | clk,rst | acc |
| 086 | `l07_ex086` | Accumulator PC-less drill init=244 | clk,rst | acc |
| 087 | `l07_ex087` | Accumulator PC-less drill init=247 | clk,rst | acc |
| 088 | `l07_ex088` | Accumulator PC-less drill init=250 | clk,rst | acc |
| 089 | `l07_ex089` | Accumulator PC-less drill init=253 | clk,rst | acc |
| 090 | `l07_ex090` | Accumulator PC-less drill init=0 | clk,rst | acc |
| 091 | `l07_ex091` | Accumulator PC-less drill init=3 | clk,rst | acc |
| 092 | `l07_ex092` | Accumulator PC-less drill init=6 | clk,rst | acc |
| 093 | `l07_ex093` | Accumulator PC-less drill init=9 | clk,rst | acc |
| 094 | `l07_ex094` | Accumulator PC-less drill init=12 | clk,rst | acc |
| 095 | `l07_ex095` | Accumulator PC-less drill init=15 | clk,rst | acc |
| 096 | `l07_ex096` | Accumulator PC-less drill init=18 | clk,rst | acc |
| 097 | `l07_ex097` | Accumulator PC-less drill init=21 | clk,rst | acc |
| 098 | `l07_ex098` | Accumulator PC-less drill init=24 | clk,rst | acc |
| 099 | `l07_ex099` | Accumulator PC-less drill init=27 | clk,rst | acc |
| 100 | `l07_ex100` | Accumulator PC-less drill init=30 | clk,rst | acc |

See [how to run](../../tools/how-to-run.md).
