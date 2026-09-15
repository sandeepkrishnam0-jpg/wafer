# Level 04 — Finite-state machines

**Answers:** [ANSWERS.md](ANSWERS.md) (why this RTL, clock, when it fails).

**I/O law:** Next state = f(state, in); output = g(state) or g(state,in).

**Tools:** Icarus (`./scripts/run_icarus.sh rtl/ex001.v`), Verilator, Wafer lab `blink` when the header says so.

## How to write these

1. List ports. Mark each as input (stimulus) or output (result).
2. Decide combo (`assign` / `always @(*)`) vs sequential (`always @(posedge clk)`).
3. Write the Boolean or the flop update. That *is* the I/O relation.
4. Reset sequential logic. X on `q` at time 0 is not a bug in Icarus — it is uninitialized.

## Catalog (100 examples)

| # | Module | Title | Inputs | Outputs |
|---|---|---|---|---|
| 001 | `l04_ex001` | Mealy sequence detector 101 | clk,rst, din | hit |
| 002 | `l04_ex002` | Moore sequence detector 110 | clk,rst,din | hit |
| 003 | `l04_ex003` | Traffic light 3-state | clk,rst | r,y,g |
| 004 | `l04_ex004` | Handshake ready/valid latch | clk,rst, valid_i, ready_o wait | valid_o, ready_i |
| 005 | `l04_ex005` | UART baud tick FSM | clk,rst | tick |
| 006 | `l04_ex006` | Detect bit-pattern 11 (shift match) | clk,rst,din | hit |
| 007 | `l04_ex007` | Detect bit-pattern 10 (shift match) | clk,rst,din | hit |
| 008 | `l04_ex008` | Detect bit-pattern 01 (shift match) | clk,rst,din | hit |
| 009 | `l04_ex009` | Detect bit-pattern 00 (shift match) | clk,rst,din | hit |
| 010 | `l04_ex010` | Detect bit-pattern 111 (shift match) | clk,rst,din | hit |
| 011 | `l04_ex011` | Detect bit-pattern 000 (shift match) | clk,rst,din | hit |
| 012 | `l04_ex012` | Detect bit-pattern 1010 (shift match) | clk,rst,din | hit |
| 013 | `l04_ex013` | Detect bit-pattern 1101 (shift match) | clk,rst,din | hit |
| 014 | `l04_ex014` | Detect bit-pattern 1001 (shift match) | clk,rst,din | hit |
| 015 | `l04_ex015` | Detect bit-pattern 0101 (shift match) | clk,rst,din | hit |
| 016 | `l04_ex016` | 3-state one-hot-ish stepper | clk,rst,go | done, st |
| 017 | `l04_ex017` | 4-state one-hot-ish stepper | clk,rst,go | done, st |
| 018 | `l04_ex018` | 5-state one-hot-ish stepper | clk,rst,go | done, st |
| 019 | `l04_ex019` | 6-state one-hot-ish stepper | clk,rst,go | done, st |
| 020 | `l04_ex020` | 3-state one-hot-ish stepper | clk,rst,go | done, st |
| 021 | `l04_ex021` | 4-state one-hot-ish stepper | clk,rst,go | done, st |
| 022 | `l04_ex022` | 5-state one-hot-ish stepper | clk,rst,go | done, st |
| 023 | `l04_ex023` | 6-state one-hot-ish stepper | clk,rst,go | done, st |
| 024 | `l04_ex024` | 3-state one-hot-ish stepper | clk,rst,go | done, st |
| 025 | `l04_ex025` | 4-state one-hot-ish stepper | clk,rst,go | done, st |
| 026 | `l04_ex026` | 5-state one-hot-ish stepper | clk,rst,go | done, st |
| 027 | `l04_ex027` | 6-state one-hot-ish stepper | clk,rst,go | done, st |
| 028 | `l04_ex028` | 3-state one-hot-ish stepper | clk,rst,go | done, st |
| 029 | `l04_ex029` | 4-state one-hot-ish stepper | clk,rst,go | done, st |
| 030 | `l04_ex030` | 5-state one-hot-ish stepper | clk,rst,go | done, st |
| 031 | `l04_ex031` | 6-state one-hot-ish stepper | clk,rst,go | done, st |
| 032 | `l04_ex032` | 3-state one-hot-ish stepper | clk,rst,go | done, st |
| 033 | `l04_ex033` | 4-state one-hot-ish stepper | clk,rst,go | done, st |
| 034 | `l04_ex034` | 5-state one-hot-ish stepper | clk,rst,go | done, st |
| 035 | `l04_ex035` | 6-state one-hot-ish stepper | clk,rst,go | done, st |
| 036 | `l04_ex036` | 3-state one-hot-ish stepper | clk,rst,go | done, st |
| 037 | `l04_ex037` | 4-state one-hot-ish stepper | clk,rst,go | done, st |
| 038 | `l04_ex038` | 5-state one-hot-ish stepper | clk,rst,go | done, st |
| 039 | `l04_ex039` | 6-state one-hot-ish stepper | clk,rst,go | done, st |
| 040 | `l04_ex040` | 3-state one-hot-ish stepper | clk,rst,go | done, st |
| 041 | `l04_ex041` | 4-state one-hot-ish stepper | clk,rst,go | done, st |
| 042 | `l04_ex042` | 5-state one-hot-ish stepper | clk,rst,go | done, st |
| 043 | `l04_ex043` | 6-state one-hot-ish stepper | clk,rst,go | done, st |
| 044 | `l04_ex044` | 3-state one-hot-ish stepper | clk,rst,go | done, st |
| 045 | `l04_ex045` | 4-state one-hot-ish stepper | clk,rst,go | done, st |
| 046 | `l04_ex046` | 5-state one-hot-ish stepper | clk,rst,go | done, st |
| 047 | `l04_ex047` | 6-state one-hot-ish stepper | clk,rst,go | done, st |
| 048 | `l04_ex048` | 3-state one-hot-ish stepper | clk,rst,go | done, st |
| 049 | `l04_ex049` | 4-state one-hot-ish stepper | clk,rst,go | done, st |
| 050 | `l04_ex050` | 5-state one-hot-ish stepper | clk,rst,go | done, st |
| 051 | `l04_ex051` | 6-state one-hot-ish stepper | clk,rst,go | done, st |
| 052 | `l04_ex052` | 3-state one-hot-ish stepper | clk,rst,go | done, st |
| 053 | `l04_ex053` | 4-state one-hot-ish stepper | clk,rst,go | done, st |
| 054 | `l04_ex054` | 5-state one-hot-ish stepper | clk,rst,go | done, st |
| 055 | `l04_ex055` | 6-state one-hot-ish stepper | clk,rst,go | done, st |
| 056 | `l04_ex056` | 3-state one-hot-ish stepper | clk,rst,go | done, st |
| 057 | `l04_ex057` | 4-state one-hot-ish stepper | clk,rst,go | done, st |
| 058 | `l04_ex058` | 5-state one-hot-ish stepper | clk,rst,go | done, st |
| 059 | `l04_ex059` | 6-state one-hot-ish stepper | clk,rst,go | done, st |
| 060 | `l04_ex060` | 3-state one-hot-ish stepper | clk,rst,go | done, st |
| 061 | `l04_ex061` | 4-state one-hot-ish stepper | clk,rst,go | done, st |
| 062 | `l04_ex062` | 5-state one-hot-ish stepper | clk,rst,go | done, st |
| 063 | `l04_ex063` | 6-state one-hot-ish stepper | clk,rst,go | done, st |
| 064 | `l04_ex064` | 3-state one-hot-ish stepper | clk,rst,go | done, st |
| 065 | `l04_ex065` | 4-state one-hot-ish stepper | clk,rst,go | done, st |
| 066 | `l04_ex066` | 5-state one-hot-ish stepper | clk,rst,go | done, st |
| 067 | `l04_ex067` | 6-state one-hot-ish stepper | clk,rst,go | done, st |
| 068 | `l04_ex068` | 3-state one-hot-ish stepper | clk,rst,go | done, st |
| 069 | `l04_ex069` | 4-state one-hot-ish stepper | clk,rst,go | done, st |
| 070 | `l04_ex070` | 5-state one-hot-ish stepper | clk,rst,go | done, st |
| 071 | `l04_ex071` | 6-state one-hot-ish stepper | clk,rst,go | done, st |
| 072 | `l04_ex072` | 3-state one-hot-ish stepper | clk,rst,go | done, st |
| 073 | `l04_ex073` | 4-state one-hot-ish stepper | clk,rst,go | done, st |
| 074 | `l04_ex074` | 5-state one-hot-ish stepper | clk,rst,go | done, st |
| 075 | `l04_ex075` | 6-state one-hot-ish stepper | clk,rst,go | done, st |
| 076 | `l04_ex076` | 3-state one-hot-ish stepper | clk,rst,go | done, st |
| 077 | `l04_ex077` | 4-state one-hot-ish stepper | clk,rst,go | done, st |
| 078 | `l04_ex078` | 5-state one-hot-ish stepper | clk,rst,go | done, st |
| 079 | `l04_ex079` | 6-state one-hot-ish stepper | clk,rst,go | done, st |
| 080 | `l04_ex080` | 3-state one-hot-ish stepper | clk,rst,go | done, st |
| 081 | `l04_ex081` | 4-state one-hot-ish stepper | clk,rst,go | done, st |
| 082 | `l04_ex082` | 5-state one-hot-ish stepper | clk,rst,go | done, st |
| 083 | `l04_ex083` | 6-state one-hot-ish stepper | clk,rst,go | done, st |
| 084 | `l04_ex084` | 3-state one-hot-ish stepper | clk,rst,go | done, st |
| 085 | `l04_ex085` | 4-state one-hot-ish stepper | clk,rst,go | done, st |
| 086 | `l04_ex086` | 5-state one-hot-ish stepper | clk,rst,go | done, st |
| 087 | `l04_ex087` | 6-state one-hot-ish stepper | clk,rst,go | done, st |
| 088 | `l04_ex088` | 3-state one-hot-ish stepper | clk,rst,go | done, st |
| 089 | `l04_ex089` | 4-state one-hot-ish stepper | clk,rst,go | done, st |
| 090 | `l04_ex090` | 5-state one-hot-ish stepper | clk,rst,go | done, st |
| 091 | `l04_ex091` | 6-state one-hot-ish stepper | clk,rst,go | done, st |
| 092 | `l04_ex092` | 3-state one-hot-ish stepper | clk,rst,go | done, st |
| 093 | `l04_ex093` | 4-state one-hot-ish stepper | clk,rst,go | done, st |
| 094 | `l04_ex094` | 5-state one-hot-ish stepper | clk,rst,go | done, st |
| 095 | `l04_ex095` | 6-state one-hot-ish stepper | clk,rst,go | done, st |
| 096 | `l04_ex096` | 3-state one-hot-ish stepper | clk,rst,go | done, st |
| 097 | `l04_ex097` | 4-state one-hot-ish stepper | clk,rst,go | done, st |
| 098 | `l04_ex098` | 5-state one-hot-ish stepper | clk,rst,go | done, st |
| 099 | `l04_ex099` | 6-state one-hot-ish stepper | clk,rst,go | done, st |
| 100 | `l04_ex100` | 3-state one-hot-ish stepper | clk,rst,go | done, st |

See [how to run](../../tools/how-to-run.md).
