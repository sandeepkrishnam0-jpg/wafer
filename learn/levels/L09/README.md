# Level 09 — FPGA / ASIC hygiene and TPU PEs

**Answers:** [ANSWERS.md](ANSWERS.md) (why this RTL, clock, when it fails).

**I/O law:** MAC: psum' = psum + a*w. CDC, reset sync, clock gate.

**Tools:** Icarus (`./scripts/run_icarus.sh rtl/ex001.v`), Verilator, Wafer lab `no` when the header says so.

## How to write these

1. List ports. Mark each as input (stimulus) or output (result).
2. Decide combo (`assign` / `always @(*)`) vs sequential (`always @(posedge clk)`).
3. Write the Boolean or the flop update. That *is* the I/O relation.
4. Reset sequential logic. X on `q` at time 0 is not a bug in Icarus — it is uninitialized.

## Catalog (100 examples)

| # | Module | Title | Inputs | Outputs |
|---|---|---|---|---|
| 001 | `l09_ex001` | TPU PE MAC (weight-stationary) | clk,rst, load_w, w, a, psum_in | psum_out, a_out |
| 002 | `l09_ex002` | 2x2 systolic wrapper (manual instances) | clk,rst, load, a0,a1, w00.. | c00,c01,c10,c11 |
| 003 | `l09_ex003` | ReLU INT16 | x[15:0] signed | y |
| 004 | `l09_ex004` | Reset synchronizer (async assert) | clk, rst_n_async | rst_n_sync |
| 005 | `l09_ex005` | ICG clock-gate latch style (combo AND) | clk, en | gclk |
| 006 | `l09_ex006` | Quantize 16→8 (sat+shift) | x[15:0] | q[7:0] |
| 007 | `l09_ex007` | ACC MAC width=4 | a,w | p |
| 008 | `l09_ex008` | ACC MAC width=5 | a,w | p |
| 009 | `l09_ex009` | ACC MAC width=6 | a,w | p |
| 010 | `l09_ex010` | ACC MAC width=7 | a,w | p |
| 011 | `l09_ex011` | ACC MAC width=8 | a,w | p |
| 012 | `l09_ex012` | ACC MAC width=4 | a,w | p |
| 013 | `l09_ex013` | ACC MAC width=5 | a,w | p |
| 014 | `l09_ex014` | ACC MAC width=6 | a,w | p |
| 015 | `l09_ex015` | ACC MAC width=7 | a,w | p |
| 016 | `l09_ex016` | ACC MAC width=8 | a,w | p |
| 017 | `l09_ex017` | ACC MAC width=4 | a,w | p |
| 018 | `l09_ex018` | ACC MAC width=5 | a,w | p |
| 019 | `l09_ex019` | ACC MAC width=6 | a,w | p |
| 020 | `l09_ex020` | ACC MAC width=7 | a,w | p |
| 021 | `l09_ex021` | ACC MAC width=8 | a,w | p |
| 022 | `l09_ex022` | ACC MAC width=4 | a,w | p |
| 023 | `l09_ex023` | ACC MAC width=5 | a,w | p |
| 024 | `l09_ex024` | ACC MAC width=6 | a,w | p |
| 025 | `l09_ex025` | ACC MAC width=7 | a,w | p |
| 026 | `l09_ex026` | ACC MAC width=8 | a,w | p |
| 027 | `l09_ex027` | ACC MAC width=4 | a,w | p |
| 028 | `l09_ex028` | ACC MAC width=5 | a,w | p |
| 029 | `l09_ex029` | ACC MAC width=6 | a,w | p |
| 030 | `l09_ex030` | ACC MAC width=7 | a,w | p |
| 031 | `l09_ex031` | ACC MAC width=8 | a,w | p |
| 032 | `l09_ex032` | ACC MAC width=4 | a,w | p |
| 033 | `l09_ex033` | ACC MAC width=5 | a,w | p |
| 034 | `l09_ex034` | ACC MAC width=6 | a,w | p |
| 035 | `l09_ex035` | ACC MAC width=7 | a,w | p |
| 036 | `l09_ex036` | ACC MAC width=8 | a,w | p |
| 037 | `l09_ex037` | ACC MAC width=4 | a,w | p |
| 038 | `l09_ex038` | ACC MAC width=5 | a,w | p |
| 039 | `l09_ex039` | ACC MAC width=6 | a,w | p |
| 040 | `l09_ex040` | ACC MAC width=7 | a,w | p |
| 041 | `l09_ex041` | ACC MAC width=8 | a,w | p |
| 042 | `l09_ex042` | ACC MAC width=4 | a,w | p |
| 043 | `l09_ex043` | ACC MAC width=5 | a,w | p |
| 044 | `l09_ex044` | ACC MAC width=6 | a,w | p |
| 045 | `l09_ex045` | ACC MAC width=7 | a,w | p |
| 046 | `l09_ex046` | ACC MAC width=8 | a,w | p |
| 047 | `l09_ex047` | ACC MAC width=4 | a,w | p |
| 048 | `l09_ex048` | ACC MAC width=5 | a,w | p |
| 049 | `l09_ex049` | ACC MAC width=6 | a,w | p |
| 050 | `l09_ex050` | ACC MAC width=7 | a,w | p |
| 051 | `l09_ex051` | ACC MAC width=8 | a,w | p |
| 052 | `l09_ex052` | ACC MAC width=4 | a,w | p |
| 053 | `l09_ex053` | ACC MAC width=5 | a,w | p |
| 054 | `l09_ex054` | ACC MAC width=6 | a,w | p |
| 055 | `l09_ex055` | ACC MAC width=7 | a,w | p |
| 056 | `l09_ex056` | ACC MAC width=8 | a,w | p |
| 057 | `l09_ex057` | ACC MAC width=4 | a,w | p |
| 058 | `l09_ex058` | ACC MAC width=5 | a,w | p |
| 059 | `l09_ex059` | ACC MAC width=6 | a,w | p |
| 060 | `l09_ex060` | ACC MAC width=7 | a,w | p |
| 061 | `l09_ex061` | ACC MAC width=8 | a,w | p |
| 062 | `l09_ex062` | ACC MAC width=4 | a,w | p |
| 063 | `l09_ex063` | ACC MAC width=5 | a,w | p |
| 064 | `l09_ex064` | ACC MAC width=6 | a,w | p |
| 065 | `l09_ex065` | ACC MAC width=7 | a,w | p |
| 066 | `l09_ex066` | ACC MAC width=8 | a,w | p |
| 067 | `l09_ex067` | ACC MAC width=4 | a,w | p |
| 068 | `l09_ex068` | ACC MAC width=5 | a,w | p |
| 069 | `l09_ex069` | ACC MAC width=6 | a,w | p |
| 070 | `l09_ex070` | ACC MAC width=7 | a,w | p |
| 071 | `l09_ex071` | ACC MAC width=8 | a,w | p |
| 072 | `l09_ex072` | ACC MAC width=4 | a,w | p |
| 073 | `l09_ex073` | ACC MAC width=5 | a,w | p |
| 074 | `l09_ex074` | ACC MAC width=6 | a,w | p |
| 075 | `l09_ex075` | ACC MAC width=7 | a,w | p |
| 076 | `l09_ex076` | ACC MAC width=8 | a,w | p |
| 077 | `l09_ex077` | ACC MAC width=4 | a,w | p |
| 078 | `l09_ex078` | ACC MAC width=5 | a,w | p |
| 079 | `l09_ex079` | ACC MAC width=6 | a,w | p |
| 080 | `l09_ex080` | ACC MAC width=7 | a,w | p |
| 081 | `l09_ex081` | ACC MAC width=8 | a,w | p |
| 082 | `l09_ex082` | ACC MAC width=4 | a,w | p |
| 083 | `l09_ex083` | ACC MAC width=5 | a,w | p |
| 084 | `l09_ex084` | ACC MAC width=6 | a,w | p |
| 085 | `l09_ex085` | ACC MAC width=7 | a,w | p |
| 086 | `l09_ex086` | ACC MAC width=8 | a,w | p |
| 087 | `l09_ex087` | ACC MAC width=4 | a,w | p |
| 088 | `l09_ex088` | ACC MAC width=5 | a,w | p |
| 089 | `l09_ex089` | ACC MAC width=6 | a,w | p |
| 090 | `l09_ex090` | ACC MAC width=7 | a,w | p |
| 091 | `l09_ex091` | ACC MAC width=8 | a,w | p |
| 092 | `l09_ex092` | ACC MAC width=4 | a,w | p |
| 093 | `l09_ex093` | ACC MAC width=5 | a,w | p |
| 094 | `l09_ex094` | ACC MAC width=6 | a,w | p |
| 095 | `l09_ex095` | ACC MAC width=7 | a,w | p |
| 096 | `l09_ex096` | ACC MAC width=8 | a,w | p |
| 097 | `l09_ex097` | ACC MAC width=4 | a,w | p |
| 098 | `l09_ex098` | ACC MAC width=5 | a,w | p |
| 099 | `l09_ex099` | ACC MAC width=6 | a,w | p |
| 100 | `l09_ex100` | ACC MAC width=7 | a,w | p |

See [how to run](../../tools/how-to-run.md).
