# Level 01 — Gates and 1-bit combinational logic

**Answers:** [ANSWERS.md](ANSWERS.md) (why this RTL, clock, when it fails).

**I/O law:** Boolean clouds. Outputs follow inputs in the same timestep.

**Tools:** Icarus (`./scripts/run_icarus.sh rtl/ex001.v`), Verilator, Wafer lab `alu` when the header says so.

## How to write these

1. List ports. Mark each as input (stimulus) or output (result).
2. Decide combo (`assign` / `always @(*)`) vs sequential (`always @(posedge clk)`).
3. Write the Boolean or the flop update. That *is* the I/O relation.
4. Reset sequential logic. X on `q` at time 0 is not a bug in Icarus — it is uninitialized.

## Catalog (100 examples)

| # | Module | Title | Inputs | Outputs |
|---|---|---|---|---|
| 001 | `l01_ex001` | 1-bit AND | 1-bit a,b | 1-bit y |
| 002 | `l01_ex002` | 1-bit OR | 1-bit a,b | 1-bit y |
| 003 | `l01_ex003` | 1-bit NAND | 1-bit a,b | 1-bit y |
| 004 | `l01_ex004` | 1-bit NOR | 1-bit a,b | 1-bit y |
| 005 | `l01_ex005` | 1-bit XOR | 1-bit a,b | 1-bit y |
| 006 | `l01_ex006` | 1-bit XNOR | 1-bit a,b | 1-bit y |
| 007 | `l01_ex007` | 2-bit AND | 2-bit a,b | 2-bit y |
| 008 | `l01_ex008` | 2-bit OR | 2-bit a,b | 2-bit y |
| 009 | `l01_ex009` | 2-bit NAND | 2-bit a,b | 2-bit y |
| 010 | `l01_ex010` | 2-bit NOR | 2-bit a,b | 2-bit y |
| 011 | `l01_ex011` | 2-bit XOR | 2-bit a,b | 2-bit y |
| 012 | `l01_ex012` | 2-bit XNOR | 2-bit a,b | 2-bit y |
| 013 | `l01_ex013` | 4-bit AND | 4-bit a,b | 4-bit y |
| 014 | `l01_ex014` | 4-bit OR | 4-bit a,b | 4-bit y |
| 015 | `l01_ex015` | 4-bit NAND | 4-bit a,b | 4-bit y |
| 016 | `l01_ex016` | 4-bit NOR | 4-bit a,b | 4-bit y |
| 017 | `l01_ex017` | 4-bit XOR | 4-bit a,b | 4-bit y |
| 018 | `l01_ex018` | 4-bit XNOR | 4-bit a,b | 4-bit y |
| 019 | `l01_ex019` | 8-bit AND | 8-bit a,b | 8-bit y |
| 020 | `l01_ex020` | 8-bit OR | 8-bit a,b | 8-bit y |
| 021 | `l01_ex021` | 8-bit NAND | 8-bit a,b | 8-bit y |
| 022 | `l01_ex022` | 8-bit NOR | 8-bit a,b | 8-bit y |
| 023 | `l01_ex023` | 8-bit XOR | 8-bit a,b | 8-bit y |
| 024 | `l01_ex024` | 8-bit XNOR | 8-bit a,b | 8-bit y |
| 025 | `l01_ex025` | Inverter | 1-bit a | 1-bit y |
| 026 | `l01_ex026` | Buffer / identity | 1-bit a | 1-bit y |
| 027 | `l01_ex027` | 2:1 mux (ternary) | sel, d0, d1 | y |
| 028 | `l01_ex028` | 2:1 mux (AND-OR) | sel, d0, d1 | y |
| 029 | `l01_ex029` | 4:1 mux | sel[1:0], d0..d3 | y |
| 030 | `l01_ex030` | 1:2 demux | sel, d | y0,y1 |
| 031 | `l01_ex031` | 2-to-4 decoder | a[1:0] | y[3:0] one-hot |
| 032 | `l01_ex032` | 3-to-8 decoder | a[2:0] | y[7:0] one-hot |
| 033 | `l01_ex033` | 4-to-2 encoder | one-hot d[3:0] | a[1:0] |
| 034 | `l01_ex034` | Priority encoder 8-to-3 | d[7:0] | a[2:0], valid |
| 035 | `l01_ex035` | Half adder | a,b | sum, carry |
| 036 | `l01_ex036` | Full adder | a,b,cin | sum, cout |
| 037 | `l01_ex037` | Half subtractor | a,b | diff, borrow |
| 038 | `l01_ex038` | Majority of 3 | a,b,c | y |
| 039 | `l01_ex039` | AOI21 | a,b,c | y |
| 040 | `l01_ex040` | OAI21 | a,b,c | y |
| 041 | `l01_ex041` | XOR from NAND only | a,b | y |
| 042 | `l01_ex042` | Even parity 4 | d[3:0] | p |
| 043 | `l01_ex043` | Odd parity 8 | d[7:0] | p |
| 044 | `l01_ex044` | Equality 4-bit | a,b [3:0] | eq |
| 045 | `l01_ex045` | Greater-than 4-bit | a,b | gt |
| 046 | `l01_ex046` | Binary to Gray 4 | b[3:0] | g[3:0] |
| 047 | `l01_ex047` | Gray to binary 4 | g[3:0] | b[3:0] |
| 048 | `l01_ex048` | Enable AND | en, d | y |
| 049 | `l01_ex049` | Tri-state lookalike | oe, d | y |
| 050 | `l01_ex050` | 7-segment decoder (0-9) | bcd[3:0] | seg[6:0] |
| 051 | `l01_ex051` | Population count 4 | d[3:0] | c[2:0] |
| 052 | `l01_ex052` | Bit reverse 8 | a[7:0] | y[7:0] |
| 053 | `l01_ex053` | Nibble swap | a[7:0] | y[7:0] |
| 054 | `l01_ex054` | Absolute difference 4 (unsigned min) | a,b | d |
| 055 | `l01_ex055` | Saturating increment 4 | a | y |
| 056 | `l01_ex056` | Thermometer 3-to-7 | a[2:0] | t[6:0] |
| 057 | `l01_ex057` | AND-reduction 8 | a[7:0] | y |
| 058 | `l01_ex058` | OR-reduction 8 | a[7:0] | y |
| 059 | `l01_ex059` | One-hot check | a[7:0] | ok |
| 060 | `l01_ex060` | Min of two 4-bit | a,b | m |
| 061 | `l01_ex061` | Max of two 4-bit | a,b | m |
| 062 | `l01_ex062` | Carry-less AND-OR tree | a,b,c,d | y |
| 063 | `l01_ex063` | XNOR equality 1-bit | a,b | eq |
| 064 | `l01_ex064` | 3-input XOR | a,b,c | y |
| 065 | `l01_ex065` | Inverter chain 3 (combo delay teaching) | a | y |
| 066 | `l01_ex066` | Mux with enable (4:1 + oe) | sel, d[3:0], oe | y |
| 067 | `l01_ex067` | Decoder with enable | a[1:0], en | y[3:0] |
| 068 | `l01_ex068` | Full adder from two half adders | a,b,cin | sum,cout |
| 069 | `l01_ex069` | 2-bit unsigned adder (ripple) | a,b [1:0] | s[1:0], cout |
| 070 | `l01_ex070` | Broadcast AND (mask) | data[7:0], mask[7:0] | y |
| 071 | `l01_ex071` | Is power-of-two | a[7:0] | y |
| 072 | `l01_ex072` | Clamp to 0..9 (BCD digit) | a[3:0] | d |
| 073 | `l01_ex073` | Mux2 on 8-bit bus | sel, d0,d1 [7:0] | y[7:0] |
| 074 | `l01_ex074` | Bitwise NOT 8 | a[7:0] | y |
| 075 | `l01_ex075` | Left shift 1 (combo) | a[7:0] | y, cout |
| 076 | `l01_ex076` | Right shift 1 logical | a[7:0] | y, cout |
| 077 | `l01_ex077` | Arithmetic right shift 1 | a[7:0] signed-looking | y |
| 078 | `l01_ex078` | Rotate left 1 | a[7:0] | y |
| 079 | `l01_ex079` | Rotate right 1 | a[7:0] | y |
| 080 | `l01_ex080` | Concat two nibbles | hi,lo [3:0] | y[7:0] |
| 081 | `l01_ex081` | Slice low nibble | a[7:0] | lo[3:0] |
| 082 | `l01_ex082` | Compare to constant 0xA5 | a[7:0] | hit |
| 083 | `l01_ex083` | Generate even/odd flag | a[7:0] | odd |
| 084 | `l01_ex084` | Wired AND of 4 flags | f0,f1,f2,f3 | all_ok |
| 085 | `l01_ex085` | Priority mux (irq) | irq[3:0] | id[1:0], any |
| 086 | `l01_ex086` | 3-bit AND (extra width drill) | 3-bit a,b | 3-bit y |
| 087 | `l01_ex087` | 5-bit OR (extra width drill) | 5-bit a,b | 5-bit y |
| 088 | `l01_ex088` | 6-bit XOR (extra width drill) | 6-bit a,b | 6-bit y |
| 089 | `l01_ex089` | 7-bit AND (extra width drill) | 7-bit a,b | 7-bit y |
| 090 | `l01_ex090` | 3-bit OR (extra width drill) | 3-bit a,b | 3-bit y |
| 091 | `l01_ex091` | 5-bit XOR (extra width drill) | 5-bit a,b | 5-bit y |
| 092 | `l01_ex092` | 6-bit AND (extra width drill) | 6-bit a,b | 6-bit y |
| 093 | `l01_ex093` | 7-bit OR (extra width drill) | 7-bit a,b | 7-bit y |
| 094 | `l01_ex094` | 3-bit XOR (extra width drill) | 3-bit a,b | 3-bit y |
| 095 | `l01_ex095` | 5-bit AND (extra width drill) | 5-bit a,b | 5-bit y |
| 096 | `l01_ex096` | 6-bit OR (extra width drill) | 6-bit a,b | 6-bit y |
| 097 | `l01_ex097` | 7-bit XOR (extra width drill) | 7-bit a,b | 7-bit y |
| 098 | `l01_ex098` | 3-bit AND (extra width drill) | 3-bit a,b | 3-bit y |
| 099 | `l01_ex099` | 5-bit OR (extra width drill) | 5-bit a,b | 5-bit y |
| 100 | `l01_ex100` | 6-bit XOR (extra width drill) | 6-bit a,b | 6-bit y |

See [how to run](../../tools/how-to-run.md).
