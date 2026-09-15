# Level 02 — Wider combinational datapath / ALU

**Answers:** [ANSWERS.md](ANSWERS.md) (why this RTL, clock, when it fails).

**I/O law:** Buses in, buses and flags out. Still no clock.

**Tools:** Icarus (`./scripts/run_icarus.sh rtl/ex001.v`), Verilator, Wafer lab `alu` when the header says so.

## How to write these

1. List ports. Mark each as input (stimulus) or output (result).
2. Decide combo (`assign` / `always @(*)`) vs sequential (`always @(posedge clk)`).
3. Write the Boolean or the flop update. That *is* the I/O relation.
4. Reset sequential logic. X on `q` at time 0 is not a bug in Icarus — it is uninitialized.

## Catalog (100 examples)

| # | Module | Title | Inputs | Outputs |
|---|---|---|---|---|
| 001 | `l02_ex001` | 4-bit adder | a,b 4 | sum, cout |
| 002 | `l02_ex002` | 4-bit subtractor | a,b 4 | d, bout |
| 003 | `l02_ex003` | 4-bit incrementer | a 4 | y |
| 004 | `l02_ex004` | 8-bit adder | a,b 8 | sum, cout |
| 005 | `l02_ex005` | 8-bit subtractor | a,b 8 | d, bout |
| 006 | `l02_ex006` | 8-bit incrementer | a 8 | y |
| 007 | `l02_ex007` | 16-bit adder | a,b 16 | sum, cout |
| 008 | `l02_ex008` | 16-bit subtractor | a,b 16 | d, bout |
| 009 | `l02_ex009` | 16-bit incrementer | a 16 | y |
| 010 | `l02_ex010` | 8-bit bitwise AND | a,b 8 | y |
| 011 | `l02_ex011` | 8-bit bitwise OR | a,b 8 | y |
| 012 | `l02_ex012` | 8-bit bitwise XOR | a,b 8 | y |
| 013 | `l02_ex013` | 16-bit bitwise AND | a,b 16 | y |
| 014 | `l02_ex014` | 16-bit bitwise OR | a,b 16 | y |
| 015 | `l02_ex015` | 16-bit bitwise XOR | a,b 16 | y |
| 016 | `l02_ex016` | ALU8 op ADD | op,a,b | y,z |
| 017 | `l02_ex017` | ALU8 op SUB | op,a,b | y,z |
| 018 | `l02_ex018` | ALU8 op AND | op,a,b | y,z |
| 019 | `l02_ex019` | ALU8 op OR | op,a,b | y,z |
| 020 | `l02_ex020` | ALU8 op XOR | op,a,b | y,z |
| 021 | `l02_ex021` | ALU8 op NOTA | op,a,b | y,z |
| 022 | `l02_ex022` | ALU8 op SHL | op,a,b | y,z |
| 023 | `l02_ex023` | ALU8 op SHR | op,a,b | y,z |
| 024 | `l02_ex024` | ALU8 op PASS | op,a,b | y,z |
| 025 | `l02_ex025` | ALU8 op NAND | op,a,b | y,z |
| 026 | `l02_ex026` | ALU8 op NOR | op,a,b | y,z |
| 027 | `l02_ex027` | ALU8 op SLT | op,a,b | y,z |
| 028 | `l02_ex028` | 4-bit ripple carry (explicit FA chain) | a,b,cin | s,cout |
| 029 | `l02_ex029` | 4x4 unsigned multiply (combo) | a,b [3:0] | p[7:0] |
| 030 | `l02_ex030` | 8-bit barrel shift left (combo) | a[7:0], sh[2:0] | y |
| 031 | `l02_ex031` | 8-bit barrel shift right | a, sh | y |
| 032 | `l02_ex032` | Signed 8-bit compare (MSB sign) | a,b [7:0] | lt |
| 033 | `l02_ex033` | Leading-zero count 8 | a[7:0] | n[3:0] |
| 034 | `l02_ex034` | Trailing-zero count 8 | a | n |
| 035 | `l02_ex035` | Byte mux 4:1 | sel[1:0], d0..d3 [7:0] | y |
| 036 | `l02_ex036` | Carry save 3:2 compressor | a,b,c | ps, pc |
| 037 | `l02_ex037` | 8-bit adder with carry in/out | a,b,cin | s,cout |
| 038 | `l02_ex038` | BCD add 4+4 (no correction) | a,b [3:0] | s[4:0] |
| 039 | `l02_ex039` | BCD correction +6 | raw[4:0] | bcd[4:0] |
| 040 | `l02_ex040` | Population count 8 | a[7:0] | c[3:0] |
| 041 | `l02_ex041` | Gray increment (combo) | g[3:0] | ng |
| 042 | `l02_ex042` | Multiply-add MAC combo 4-bit | a,b,c [3:0] | y[8:0] |
| 043 | `l02_ex043` | Saturating add 8 | a,b | y |
| 044 | `l02_ex044` | Average of two 8-bit (unbiased >>1) | a,b | y |
| 045 | `l02_ex045` | 5-bit eq drill | a,b 5 | y |
| 046 | `l02_ex046` | 6-bit gt drill | a,b 6 | y |
| 047 | `l02_ex047` | 7-bit lt drill | a,b 7 | y |
| 048 | `l02_ex048` | 8-bit ge drill | a,b 8 | y |
| 049 | `l02_ex049` | 9-bit le drill | a,b 9 | y |
| 050 | `l02_ex050` | 10-bit add drill | a,b 10 | y |
| 051 | `l02_ex051` | 11-bit and drill | a,b 11 | y |
| 052 | `l02_ex052` | 12-bit or drill | a,b 12 | y |
| 053 | `l02_ex053` | 5-bit eq drill | a,b 5 | y |
| 054 | `l02_ex054` | 6-bit gt drill | a,b 6 | y |
| 055 | `l02_ex055` | 7-bit lt drill | a,b 7 | y |
| 056 | `l02_ex056` | 8-bit ge drill | a,b 8 | y |
| 057 | `l02_ex057` | 9-bit le drill | a,b 9 | y |
| 058 | `l02_ex058` | 10-bit add drill | a,b 10 | y |
| 059 | `l02_ex059` | 11-bit and drill | a,b 11 | y |
| 060 | `l02_ex060` | 12-bit or drill | a,b 12 | y |
| 061 | `l02_ex061` | 5-bit eq drill | a,b 5 | y |
| 062 | `l02_ex062` | 6-bit gt drill | a,b 6 | y |
| 063 | `l02_ex063` | 7-bit lt drill | a,b 7 | y |
| 064 | `l02_ex064` | 8-bit ge drill | a,b 8 | y |
| 065 | `l02_ex065` | 9-bit le drill | a,b 9 | y |
| 066 | `l02_ex066` | 10-bit add drill | a,b 10 | y |
| 067 | `l02_ex067` | 11-bit and drill | a,b 11 | y |
| 068 | `l02_ex068` | 12-bit or drill | a,b 12 | y |
| 069 | `l02_ex069` | 5-bit eq drill | a,b 5 | y |
| 070 | `l02_ex070` | 6-bit gt drill | a,b 6 | y |
| 071 | `l02_ex071` | 7-bit lt drill | a,b 7 | y |
| 072 | `l02_ex072` | 8-bit ge drill | a,b 8 | y |
| 073 | `l02_ex073` | 9-bit le drill | a,b 9 | y |
| 074 | `l02_ex074` | 10-bit add drill | a,b 10 | y |
| 075 | `l02_ex075` | 11-bit and drill | a,b 11 | y |
| 076 | `l02_ex076` | 12-bit or drill | a,b 12 | y |
| 077 | `l02_ex077` | 5-bit eq drill | a,b 5 | y |
| 078 | `l02_ex078` | 6-bit gt drill | a,b 6 | y |
| 079 | `l02_ex079` | 7-bit lt drill | a,b 7 | y |
| 080 | `l02_ex080` | 8-bit ge drill | a,b 8 | y |
| 081 | `l02_ex081` | 9-bit le drill | a,b 9 | y |
| 082 | `l02_ex082` | 10-bit add drill | a,b 10 | y |
| 083 | `l02_ex083` | 11-bit and drill | a,b 11 | y |
| 084 | `l02_ex084` | 12-bit or drill | a,b 12 | y |
| 085 | `l02_ex085` | 5-bit eq drill | a,b 5 | y |
| 086 | `l02_ex086` | 6-bit gt drill | a,b 6 | y |
| 087 | `l02_ex087` | 7-bit lt drill | a,b 7 | y |
| 088 | `l02_ex088` | 8-bit ge drill | a,b 8 | y |
| 089 | `l02_ex089` | 9-bit le drill | a,b 9 | y |
| 090 | `l02_ex090` | 10-bit add drill | a,b 10 | y |
| 091 | `l02_ex091` | 11-bit and drill | a,b 11 | y |
| 092 | `l02_ex092` | 12-bit or drill | a,b 12 | y |
| 093 | `l02_ex093` | 5-bit eq drill | a,b 5 | y |
| 094 | `l02_ex094` | 6-bit gt drill | a,b 6 | y |
| 095 | `l02_ex095` | 7-bit lt drill | a,b 7 | y |
| 096 | `l02_ex096` | 8-bit ge drill | a,b 8 | y |
| 097 | `l02_ex097` | 9-bit le drill | a,b 9 | y |
| 098 | `l02_ex098` | 10-bit add drill | a,b 10 | y |
| 099 | `l02_ex099` | 11-bit and drill | a,b 11 | y |
| 100 | `l02_ex100` | 12-bit or drill | a,b 12 | y |

See [how to run](../../tools/how-to-run.md).
