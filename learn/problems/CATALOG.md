# Learn problems (in-app judge)

999 Wafer-legal problems from `learn/levels` (skipped 1).

In the app open **Learn**. Stub in the editor, **Submit** compares your DUT to the hidden golden on the same vectors.

Solutions live in `learn/levels/Lxx/rtl/exNNN.v`. WHY / CLK / FAIL are in the problem statement and in each file header.

## L01 — Easy (100)

| # | Id | Title | I | O |
|---|---|---|---|---|
| 001 | `L01-001` | 1-bit AND | 1-bit a,b | 1-bit y |
| 002 | `L01-002` | 1-bit OR | 1-bit a,b | 1-bit y |
| 003 | `L01-003` | 1-bit NAND | 1-bit a,b | 1-bit y |
| 004 | `L01-004` | 1-bit NOR | 1-bit a,b | 1-bit y |
| 005 | `L01-005` | 1-bit XOR | 1-bit a,b | 1-bit y |
| 006 | `L01-006` | 1-bit XNOR | 1-bit a,b | 1-bit y |
| 007 | `L01-007` | 2-bit AND | 2-bit a,b | 2-bit y |
| 008 | `L01-008` | 2-bit OR | 2-bit a,b | 2-bit y |
| 009 | `L01-009` | 2-bit NAND | 2-bit a,b | 2-bit y |
| 010 | `L01-010` | 2-bit NOR | 2-bit a,b | 2-bit y |
| 011 | `L01-011` | 2-bit XOR | 2-bit a,b | 2-bit y |
| 012 | `L01-012` | 2-bit XNOR | 2-bit a,b | 2-bit y |
| 013 | `L01-013` | 4-bit AND | 4-bit a,b | 4-bit y |
| 014 | `L01-014` | 4-bit OR | 4-bit a,b | 4-bit y |
| 015 | `L01-015` | 4-bit NAND | 4-bit a,b | 4-bit y |
| 016 | `L01-016` | 4-bit NOR | 4-bit a,b | 4-bit y |
| 017 | `L01-017` | 4-bit XOR | 4-bit a,b | 4-bit y |
| 018 | `L01-018` | 4-bit XNOR | 4-bit a,b | 4-bit y |
| 019 | `L01-019` | 8-bit AND | 8-bit a,b | 8-bit y |
| 020 | `L01-020` | 8-bit OR | 8-bit a,b | 8-bit y |
| 021 | `L01-021` | 8-bit NAND | 8-bit a,b | 8-bit y |
| 022 | `L01-022` | 8-bit NOR | 8-bit a,b | 8-bit y |
| 023 | `L01-023` | 8-bit XOR | 8-bit a,b | 8-bit y |
| 024 | `L01-024` | 8-bit XNOR | 8-bit a,b | 8-bit y |
| 025 | `L01-025` | Inverter | 1-bit a | 1-bit y |
| 026 | `L01-026` | Buffer / identity | 1-bit a | 1-bit y |
| 027 | `L01-027` | 2:1 mux (ternary) | sel, d0, d1 | y |
| 028 | `L01-028` | 2:1 mux (AND-OR) | sel, d0, d1 | y |
| 029 | `L01-029` | 4:1 mux | sel[1:0], d0..d3 | y |
| 030 | `L01-030` | 1:2 demux | sel, d | y0,y1 |
| 031 | `L01-031` | 2-to-4 decoder | a[1:0] | y[3:0] one-hot |
| 032 | `L01-032` | 3-to-8 decoder | a[2:0] | y[7:0] one-hot |
| 033 | `L01-033` | 4-to-2 encoder | one-hot d[3:0] | a[1:0] |
| 034 | `L01-034` | Priority encoder 8-to-3 | d[7:0] | a[2:0], valid |
| 035 | `L01-035` | Half adder | a,b | sum, carry |
| 036 | `L01-036` | Full adder | a,b,cin | sum, cout |
| 037 | `L01-037` | Half subtractor | a,b | diff, borrow |
| 038 | `L01-038` | Majority of 3 | a,b,c | y |
| 039 | `L01-039` | AOI21 | a,b,c | y |
| 040 | `L01-040` | OAI21 | a,b,c | y |
| 041 | `L01-041` | XOR from NAND only | a,b | y |
| 042 | `L01-042` | Even parity 4 | d[3:0] | p |
| 043 | `L01-043` | Odd parity 8 | d[7:0] | p |
| 044 | `L01-044` | Equality 4-bit | a,b [3:0] | eq |
| 045 | `L01-045` | Greater-than 4-bit | a,b | gt |
| 046 | `L01-046` | Binary to Gray 4 | b[3:0] | g[3:0] |
| 047 | `L01-047` | Gray to binary 4 | g[3:0] | b[3:0] |
| 048 | `L01-048` | Enable AND | en, d | y |
| 049 | `L01-049` | Tri-state lookalike | oe, d | y |
| 050 | `L01-050` | 7-segment decoder (0-9) | bcd[3:0] | seg[6:0] |
| 051 | `L01-051` | Population count 4 | d[3:0] | c[2:0] |
| 052 | `L01-052` | Bit reverse 8 | a[7:0] | y[7:0] |
| 053 | `L01-053` | Nibble swap | a[7:0] | y[7:0] |
| 054 | `L01-054` | Absolute difference 4 (unsigned min) | a,b | d |
| 055 | `L01-055` | Saturating increment 4 | a | y |
| 056 | `L01-056` | Thermometer 3-to-7 | a[2:0] | t[6:0] |
| 057 | `L01-057` | AND-reduction 8 | a[7:0] | y |
| 058 | `L01-058` | OR-reduction 8 | a[7:0] | y |
| 059 | `L01-059` | One-hot check | a[7:0] | ok |
| 060 | `L01-060` | Min of two 4-bit | a,b | m |
| 061 | `L01-061` | Max of two 4-bit | a,b | m |
| 062 | `L01-062` | Carry-less AND-OR tree | a,b,c,d | y |
| 063 | `L01-063` | XNOR equality 1-bit | a,b | eq |
| 064 | `L01-064` | 3-input XOR | a,b,c | y |
| 065 | `L01-065` | Inverter chain 3 (combo delay teaching) | a | y |
| 066 | `L01-066` | Mux with enable (4:1 + oe) | sel, d[3:0], oe | y |
| 067 | `L01-067` | Decoder with enable | a[1:0], en | y[3:0] |
| 068 | `L01-068` | Full adder from two half adders | a,b,cin | sum,cout |
| 069 | `L01-069` | 2-bit unsigned adder (ripple) | a,b [1:0] | s[1:0], cout |
| 070 | `L01-070` | Broadcast AND (mask) | data[7:0], mask[7:0] | y |
| 071 | `L01-071` | Is power-of-two | a[7:0] | y |
| 072 | `L01-072` | Clamp to 0..9 (BCD digit) | a[3:0] | d |
| 073 | `L01-073` | Mux2 on 8-bit bus | sel, d0,d1 [7:0] | y[7:0] |
| 074 | `L01-074` | Bitwise NOT 8 | a[7:0] | y |
| 075 | `L01-075` | Left shift 1 (combo) | a[7:0] | y, cout |
| 076 | `L01-076` | Right shift 1 logical | a[7:0] | y, cout |
| 077 | `L01-077` | Arithmetic right shift 1 | a[7:0] signed-looking | y |
| 078 | `L01-078` | Rotate left 1 | a[7:0] | y |
| 079 | `L01-079` | Rotate right 1 | a[7:0] | y |
| 080 | `L01-080` | Concat two nibbles | hi,lo [3:0] | y[7:0] |
| 081 | `L01-081` | Slice low nibble | a[7:0] | lo[3:0] |
| 082 | `L01-082` | Compare to constant 0xA5 | a[7:0] | hit |
| 083 | `L01-083` | Generate even/odd flag | a[7:0] | odd |
| 084 | `L01-084` | Wired AND of 4 flags | f0,f1,f2,f3 | all_ok |
| 085 | `L01-085` | Priority mux (irq) | irq[3:0] | id[1:0], any |
| 086 | `L01-086` | 3-bit AND (extra width drill) | 3-bit a,b | 3-bit y |
| 087 | `L01-087` | 5-bit OR (extra width drill) | 5-bit a,b | 5-bit y |
| 088 | `L01-088` | 6-bit XOR (extra width drill) | 6-bit a,b | 6-bit y |
| 089 | `L01-089` | 7-bit AND (extra width drill) | 7-bit a,b | 7-bit y |
| 090 | `L01-090` | 3-bit OR (extra width drill) | 3-bit a,b | 3-bit y |
| 091 | `L01-091` | 5-bit XOR (extra width drill) | 5-bit a,b | 5-bit y |
| 092 | `L01-092` | 6-bit AND (extra width drill) | 6-bit a,b | 6-bit y |
| 093 | `L01-093` | 7-bit OR (extra width drill) | 7-bit a,b | 7-bit y |
| 094 | `L01-094` | 3-bit XOR (extra width drill) | 3-bit a,b | 3-bit y |
| 095 | `L01-095` | 5-bit AND (extra width drill) | 5-bit a,b | 5-bit y |
| 096 | `L01-096` | 6-bit OR (extra width drill) | 6-bit a,b | 6-bit y |
| 097 | `L01-097` | 7-bit XOR (extra width drill) | 7-bit a,b | 7-bit y |
| 098 | `L01-098` | 3-bit AND (extra width drill) | 3-bit a,b | 3-bit y |
| 099 | `L01-099` | 5-bit OR (extra width drill) | 5-bit a,b | 5-bit y |
| 100 | `L01-100` | 6-bit XOR (extra width drill) | 6-bit a,b | 6-bit y |

## L02 — Easy (100)

| # | Id | Title | I | O |
|---|---|---|---|---|
| 001 | `L02-001` | 4-bit adder | a,b 4 | sum, cout |
| 002 | `L02-002` | 4-bit subtractor | a,b 4 | d, bout |
| 003 | `L02-003` | 4-bit incrementer | a 4 | y |
| 004 | `L02-004` | 8-bit adder | a,b 8 | sum, cout |
| 005 | `L02-005` | 8-bit subtractor | a,b 8 | d, bout |
| 006 | `L02-006` | 8-bit incrementer | a 8 | y |
| 007 | `L02-007` | 16-bit adder | a,b 16 | sum, cout |
| 008 | `L02-008` | 16-bit subtractor | a,b 16 | d, bout |
| 009 | `L02-009` | 16-bit incrementer | a 16 | y |
| 010 | `L02-010` | 8-bit bitwise AND | a,b 8 | y |
| 011 | `L02-011` | 8-bit bitwise OR | a,b 8 | y |
| 012 | `L02-012` | 8-bit bitwise XOR | a,b 8 | y |
| 013 | `L02-013` | 16-bit bitwise AND | a,b 16 | y |
| 014 | `L02-014` | 16-bit bitwise OR | a,b 16 | y |
| 015 | `L02-015` | 16-bit bitwise XOR | a,b 16 | y |
| 016 | `L02-016` | ALU8 op ADD | op,a,b | y,z |
| 017 | `L02-017` | ALU8 op SUB | op,a,b | y,z |
| 018 | `L02-018` | ALU8 op AND | op,a,b | y,z |
| 019 | `L02-019` | ALU8 op OR | op,a,b | y,z |
| 020 | `L02-020` | ALU8 op XOR | op,a,b | y,z |
| 021 | `L02-021` | ALU8 op NOTA | op,a,b | y,z |
| 022 | `L02-022` | ALU8 op SHL | op,a,b | y,z |
| 023 | `L02-023` | ALU8 op SHR | op,a,b | y,z |
| 024 | `L02-024` | ALU8 op PASS | op,a,b | y,z |
| 025 | `L02-025` | ALU8 op NAND | op,a,b | y,z |
| 026 | `L02-026` | ALU8 op NOR | op,a,b | y,z |
| 027 | `L02-027` | ALU8 op SLT | op,a,b | y,z |
| 028 | `L02-028` | 4-bit ripple carry (explicit FA chain) | a,b,cin | s,cout |
| 029 | `L02-029` | 4x4 unsigned multiply (combo) | a,b [3:0] | p[7:0] |
| 030 | `L02-030` | 8-bit barrel shift left (combo) | a[7:0], sh[2:0] | y |
| 031 | `L02-031` | 8-bit barrel shift right | a, sh | y |
| 032 | `L02-032` | Signed 8-bit compare (MSB sign) | a,b [7:0] | lt |
| 033 | `L02-033` | Leading-zero count 8 | a[7:0] | n[3:0] |
| 034 | `L02-034` | Trailing-zero count 8 | a | n |
| 035 | `L02-035` | Byte mux 4:1 | sel[1:0], d0..d3 [7:0] | y |
| 036 | `L02-036` | Carry save 3:2 compressor | a,b,c | ps, pc |
| 037 | `L02-037` | 8-bit adder with carry in/out | a,b,cin | s,cout |
| 038 | `L02-038` | BCD add 4+4 (no correction) | a,b [3:0] | s[4:0] |
| 039 | `L02-039` | BCD correction +6 | raw[4:0] | bcd[4:0] |
| 040 | `L02-040` | Population count 8 | a[7:0] | c[3:0] |
| 041 | `L02-041` | Gray increment (combo) | g[3:0] | ng |
| 042 | `L02-042` | Multiply-add MAC combo 4-bit | a,b,c [3:0] | y[8:0] |
| 043 | `L02-043` | Saturating add 8 | a,b | y |
| 044 | `L02-044` | Average of two 8-bit (unbiased >>1) | a,b | y |
| 045 | `L02-045` | 5-bit eq drill | a,b 5 | y |
| 046 | `L02-046` | 6-bit gt drill | a,b 6 | y |
| 047 | `L02-047` | 7-bit lt drill | a,b 7 | y |
| 048 | `L02-048` | 8-bit ge drill | a,b 8 | y |
| 049 | `L02-049` | 9-bit le drill | a,b 9 | y |
| 050 | `L02-050` | 10-bit add drill | a,b 10 | y |
| 051 | `L02-051` | 11-bit and drill | a,b 11 | y |
| 052 | `L02-052` | 12-bit or drill | a,b 12 | y |
| 053 | `L02-053` | 5-bit eq drill | a,b 5 | y |
| 054 | `L02-054` | 6-bit gt drill | a,b 6 | y |
| 055 | `L02-055` | 7-bit lt drill | a,b 7 | y |
| 056 | `L02-056` | 8-bit ge drill | a,b 8 | y |
| 057 | `L02-057` | 9-bit le drill | a,b 9 | y |
| 058 | `L02-058` | 10-bit add drill | a,b 10 | y |
| 059 | `L02-059` | 11-bit and drill | a,b 11 | y |
| 060 | `L02-060` | 12-bit or drill | a,b 12 | y |
| 061 | `L02-061` | 5-bit eq drill | a,b 5 | y |
| 062 | `L02-062` | 6-bit gt drill | a,b 6 | y |
| 063 | `L02-063` | 7-bit lt drill | a,b 7 | y |
| 064 | `L02-064` | 8-bit ge drill | a,b 8 | y |
| 065 | `L02-065` | 9-bit le drill | a,b 9 | y |
| 066 | `L02-066` | 10-bit add drill | a,b 10 | y |
| 067 | `L02-067` | 11-bit and drill | a,b 11 | y |
| 068 | `L02-068` | 12-bit or drill | a,b 12 | y |
| 069 | `L02-069` | 5-bit eq drill | a,b 5 | y |
| 070 | `L02-070` | 6-bit gt drill | a,b 6 | y |
| 071 | `L02-071` | 7-bit lt drill | a,b 7 | y |
| 072 | `L02-072` | 8-bit ge drill | a,b 8 | y |
| 073 | `L02-073` | 9-bit le drill | a,b 9 | y |
| 074 | `L02-074` | 10-bit add drill | a,b 10 | y |
| 075 | `L02-075` | 11-bit and drill | a,b 11 | y |
| 076 | `L02-076` | 12-bit or drill | a,b 12 | y |
| 077 | `L02-077` | 5-bit eq drill | a,b 5 | y |
| 078 | `L02-078` | 6-bit gt drill | a,b 6 | y |
| 079 | `L02-079` | 7-bit lt drill | a,b 7 | y |
| 080 | `L02-080` | 8-bit ge drill | a,b 8 | y |
| 081 | `L02-081` | 9-bit le drill | a,b 9 | y |
| 082 | `L02-082` | 10-bit add drill | a,b 10 | y |
| 083 | `L02-083` | 11-bit and drill | a,b 11 | y |
| 084 | `L02-084` | 12-bit or drill | a,b 12 | y |
| 085 | `L02-085` | 5-bit eq drill | a,b 5 | y |
| 086 | `L02-086` | 6-bit gt drill | a,b 6 | y |
| 087 | `L02-087` | 7-bit lt drill | a,b 7 | y |
| 088 | `L02-088` | 8-bit ge drill | a,b 8 | y |
| 089 | `L02-089` | 9-bit le drill | a,b 9 | y |
| 090 | `L02-090` | 10-bit add drill | a,b 10 | y |
| 091 | `L02-091` | 11-bit and drill | a,b 11 | y |
| 092 | `L02-092` | 12-bit or drill | a,b 12 | y |
| 093 | `L02-093` | 5-bit eq drill | a,b 5 | y |
| 094 | `L02-094` | 6-bit gt drill | a,b 6 | y |
| 095 | `L02-095` | 7-bit lt drill | a,b 7 | y |
| 096 | `L02-096` | 8-bit ge drill | a,b 8 | y |
| 097 | `L02-097` | 9-bit le drill | a,b 9 | y |
| 098 | `L02-098` | 10-bit add drill | a,b 10 | y |
| 099 | `L02-099` | 11-bit and drill | a,b 11 | y |
| 100 | `L02-100` | 12-bit or drill | a,b 12 | y |

## L03 — Medium (100)

| # | Id | Title | I | O |
|---|---|---|---|---|
| 001 | `L03-001` | D flip-flop async reset | clk, rst, d | q |
| 002 | `L03-002` | DFF with enable | clk,rst,en,d | q |
| 003 | `L03-003` | T flip-flop | clk,rst,t | q |
| 004 | `L03-004` | 8-bit up counter (Wafer blinker) | clk,rst | led[7:0] |
| 005 | `L03-005` | Up/down counter 8 | clk,rst,up | q |
| 006 | `L03-006` | Mod-10 counter (BCD digit) | clk,rst | q[3:0] |
| 007 | `L03-007` | Shift register left 8 | clk,rst,din | q |
| 008 | `L03-008` | PISO (parallel in serial out) | clk,rst,load,p[7:0] | s |
| 009 | `L03-009` | SIPO (serial in parallel out) | clk,rst,din | q[7:0] |
| 010 | `L03-010` | Ring counter 4 | clk,rst | q[3:0] |
| 011 | `L03-011` | Johnson counter 4 | clk,rst | q |
| 012 | `L03-012` | Clock enable divider /2 | clk,rst | clk_div |
| 013 | `L03-013` | Two-FF synchronizer | clk,rst, async_in | sync |
| 014 | `L03-014` | Register with load and clear | clk,rst,load,clr,d[7:0] | q |
| 015 | `L03-015` | PWM 8-bit comparator | clk,rst, duty[7:0] | pwm |
| 016 | `L03-016` | 2-bit counter drill | clk,rst,... | q |
| 017 | `L03-017` | 3-bit shift-left drill | clk,rst,... | q |
| 018 | `L03-018` | 4-bit register drill | clk,rst,... | q |
| 019 | `L03-019` | 5-bit counter drill | clk,rst,... | q |
| 020 | `L03-020` | 6-bit shift-left drill | clk,rst,... | q |
| 021 | `L03-021` | 7-bit register drill | clk,rst,... | q |
| 022 | `L03-022` | 8-bit counter drill | clk,rst,... | q |
| 023 | `L03-023` | 9-bit shift-left drill | clk,rst,... | q |
| 024 | `L03-024` | 2-bit register drill | clk,rst,... | q |
| 025 | `L03-025` | 3-bit counter drill | clk,rst,... | q |
| 026 | `L03-026` | 4-bit shift-left drill | clk,rst,... | q |
| 027 | `L03-027` | 5-bit register drill | clk,rst,... | q |
| 028 | `L03-028` | 6-bit counter drill | clk,rst,... | q |
| 029 | `L03-029` | 7-bit shift-left drill | clk,rst,... | q |
| 030 | `L03-030` | 8-bit register drill | clk,rst,... | q |
| 031 | `L03-031` | 9-bit counter drill | clk,rst,... | q |
| 032 | `L03-032` | 2-bit shift-left drill | clk,rst,... | q |
| 033 | `L03-033` | 3-bit register drill | clk,rst,... | q |
| 034 | `L03-034` | 4-bit counter drill | clk,rst,... | q |
| 035 | `L03-035` | 5-bit shift-left drill | clk,rst,... | q |
| 036 | `L03-036` | 6-bit register drill | clk,rst,... | q |
| 037 | `L03-037` | 7-bit counter drill | clk,rst,... | q |
| 038 | `L03-038` | 8-bit shift-left drill | clk,rst,... | q |
| 039 | `L03-039` | 9-bit register drill | clk,rst,... | q |
| 040 | `L03-040` | 2-bit counter drill | clk,rst,... | q |
| 041 | `L03-041` | 3-bit shift-left drill | clk,rst,... | q |
| 042 | `L03-042` | 4-bit register drill | clk,rst,... | q |
| 043 | `L03-043` | 5-bit counter drill | clk,rst,... | q |
| 044 | `L03-044` | 6-bit shift-left drill | clk,rst,... | q |
| 045 | `L03-045` | 7-bit register drill | clk,rst,... | q |
| 046 | `L03-046` | 8-bit counter drill | clk,rst,... | q |
| 047 | `L03-047` | 9-bit shift-left drill | clk,rst,... | q |
| 048 | `L03-048` | 2-bit register drill | clk,rst,... | q |
| 049 | `L03-049` | 3-bit counter drill | clk,rst,... | q |
| 050 | `L03-050` | 4-bit shift-left drill | clk,rst,... | q |
| 051 | `L03-051` | 5-bit register drill | clk,rst,... | q |
| 052 | `L03-052` | 6-bit counter drill | clk,rst,... | q |
| 053 | `L03-053` | 7-bit shift-left drill | clk,rst,... | q |
| 054 | `L03-054` | 8-bit register drill | clk,rst,... | q |
| 055 | `L03-055` | 9-bit counter drill | clk,rst,... | q |
| 056 | `L03-056` | 2-bit shift-left drill | clk,rst,... | q |
| 057 | `L03-057` | 3-bit register drill | clk,rst,... | q |
| 058 | `L03-058` | 4-bit counter drill | clk,rst,... | q |
| 059 | `L03-059` | 5-bit shift-left drill | clk,rst,... | q |
| 060 | `L03-060` | 6-bit register drill | clk,rst,... | q |
| 061 | `L03-061` | 7-bit counter drill | clk,rst,... | q |
| 062 | `L03-062` | 8-bit shift-left drill | clk,rst,... | q |
| 063 | `L03-063` | 9-bit register drill | clk,rst,... | q |
| 064 | `L03-064` | 2-bit counter drill | clk,rst,... | q |
| 065 | `L03-065` | 3-bit shift-left drill | clk,rst,... | q |
| 066 | `L03-066` | 4-bit register drill | clk,rst,... | q |
| 067 | `L03-067` | 5-bit counter drill | clk,rst,... | q |
| 068 | `L03-068` | 6-bit shift-left drill | clk,rst,... | q |
| 069 | `L03-069` | 7-bit register drill | clk,rst,... | q |
| 070 | `L03-070` | 8-bit counter drill | clk,rst,... | q |
| 071 | `L03-071` | 9-bit shift-left drill | clk,rst,... | q |
| 072 | `L03-072` | 2-bit register drill | clk,rst,... | q |
| 073 | `L03-073` | 3-bit counter drill | clk,rst,... | q |
| 074 | `L03-074` | 4-bit shift-left drill | clk,rst,... | q |
| 075 | `L03-075` | 5-bit register drill | clk,rst,... | q |
| 076 | `L03-076` | 6-bit counter drill | clk,rst,... | q |
| 077 | `L03-077` | 7-bit shift-left drill | clk,rst,... | q |
| 078 | `L03-078` | 8-bit register drill | clk,rst,... | q |
| 079 | `L03-079` | 9-bit counter drill | clk,rst,... | q |
| 080 | `L03-080` | 2-bit shift-left drill | clk,rst,... | q |
| 081 | `L03-081` | 3-bit register drill | clk,rst,... | q |
| 082 | `L03-082` | 4-bit counter drill | clk,rst,... | q |
| 083 | `L03-083` | 5-bit shift-left drill | clk,rst,... | q |
| 084 | `L03-084` | 6-bit register drill | clk,rst,... | q |
| 085 | `L03-085` | 7-bit counter drill | clk,rst,... | q |
| 086 | `L03-086` | 8-bit shift-left drill | clk,rst,... | q |
| 087 | `L03-087` | 9-bit register drill | clk,rst,... | q |
| 088 | `L03-088` | 2-bit counter drill | clk,rst,... | q |
| 089 | `L03-089` | 3-bit shift-left drill | clk,rst,... | q |
| 090 | `L03-090` | 4-bit register drill | clk,rst,... | q |
| 091 | `L03-091` | 5-bit counter drill | clk,rst,... | q |
| 092 | `L03-092` | 6-bit shift-left drill | clk,rst,... | q |
| 093 | `L03-093` | 7-bit register drill | clk,rst,... | q |
| 094 | `L03-094` | 8-bit counter drill | clk,rst,... | q |
| 095 | `L03-095` | 9-bit shift-left drill | clk,rst,... | q |
| 096 | `L03-096` | 2-bit register drill | clk,rst,... | q |
| 097 | `L03-097` | 3-bit counter drill | clk,rst,... | q |
| 098 | `L03-098` | 4-bit shift-left drill | clk,rst,... | q |
| 099 | `L03-099` | 5-bit register drill | clk,rst,... | q |
| 100 | `L03-100` | 6-bit counter drill | clk,rst,... | q |

## L04 — Medium (100)

| # | Id | Title | I | O |
|---|---|---|---|---|
| 001 | `L04-001` | Mealy sequence detector 101 | clk,rst, din | hit |
| 002 | `L04-002` | Moore sequence detector 110 | clk,rst,din | hit |
| 003 | `L04-003` | Traffic light 3-state | clk,rst | r,y,g |
| 004 | `L04-004` | Handshake ready/valid latch | clk,rst, valid_i, ready_o wait | valid_o, ready_i |
| 005 | `L04-005` | UART baud tick FSM | clk,rst | tick |
| 006 | `L04-006` | Detect bit-pattern 11 (shift match) | clk,rst,din | hit |
| 007 | `L04-007` | Detect bit-pattern 10 (shift match) | clk,rst,din | hit |
| 008 | `L04-008` | Detect bit-pattern 01 (shift match) | clk,rst,din | hit |
| 009 | `L04-009` | Detect bit-pattern 00 (shift match) | clk,rst,din | hit |
| 010 | `L04-010` | Detect bit-pattern 111 (shift match) | clk,rst,din | hit |
| 011 | `L04-011` | Detect bit-pattern 000 (shift match) | clk,rst,din | hit |
| 012 | `L04-012` | Detect bit-pattern 1010 (shift match) | clk,rst,din | hit |
| 013 | `L04-013` | Detect bit-pattern 1101 (shift match) | clk,rst,din | hit |
| 014 | `L04-014` | Detect bit-pattern 1001 (shift match) | clk,rst,din | hit |
| 015 | `L04-015` | Detect bit-pattern 0101 (shift match) | clk,rst,din | hit |
| 016 | `L04-016` | 3-state one-hot-ish stepper | clk,rst,go | done, st |
| 017 | `L04-017` | 4-state one-hot-ish stepper | clk,rst,go | done, st |
| 018 | `L04-018` | 5-state one-hot-ish stepper | clk,rst,go | done, st |
| 019 | `L04-019` | 6-state one-hot-ish stepper | clk,rst,go | done, st |
| 020 | `L04-020` | 3-state one-hot-ish stepper | clk,rst,go | done, st |
| 021 | `L04-021` | 4-state one-hot-ish stepper | clk,rst,go | done, st |
| 022 | `L04-022` | 5-state one-hot-ish stepper | clk,rst,go | done, st |
| 023 | `L04-023` | 6-state one-hot-ish stepper | clk,rst,go | done, st |
| 024 | `L04-024` | 3-state one-hot-ish stepper | clk,rst,go | done, st |
| 025 | `L04-025` | 4-state one-hot-ish stepper | clk,rst,go | done, st |
| 026 | `L04-026` | 5-state one-hot-ish stepper | clk,rst,go | done, st |
| 027 | `L04-027` | 6-state one-hot-ish stepper | clk,rst,go | done, st |
| 028 | `L04-028` | 3-state one-hot-ish stepper | clk,rst,go | done, st |
| 029 | `L04-029` | 4-state one-hot-ish stepper | clk,rst,go | done, st |
| 030 | `L04-030` | 5-state one-hot-ish stepper | clk,rst,go | done, st |
| 031 | `L04-031` | 6-state one-hot-ish stepper | clk,rst,go | done, st |
| 032 | `L04-032` | 3-state one-hot-ish stepper | clk,rst,go | done, st |
| 033 | `L04-033` | 4-state one-hot-ish stepper | clk,rst,go | done, st |
| 034 | `L04-034` | 5-state one-hot-ish stepper | clk,rst,go | done, st |
| 035 | `L04-035` | 6-state one-hot-ish stepper | clk,rst,go | done, st |
| 036 | `L04-036` | 3-state one-hot-ish stepper | clk,rst,go | done, st |
| 037 | `L04-037` | 4-state one-hot-ish stepper | clk,rst,go | done, st |
| 038 | `L04-038` | 5-state one-hot-ish stepper | clk,rst,go | done, st |
| 039 | `L04-039` | 6-state one-hot-ish stepper | clk,rst,go | done, st |
| 040 | `L04-040` | 3-state one-hot-ish stepper | clk,rst,go | done, st |
| 041 | `L04-041` | 4-state one-hot-ish stepper | clk,rst,go | done, st |
| 042 | `L04-042` | 5-state one-hot-ish stepper | clk,rst,go | done, st |
| 043 | `L04-043` | 6-state one-hot-ish stepper | clk,rst,go | done, st |
| 044 | `L04-044` | 3-state one-hot-ish stepper | clk,rst,go | done, st |
| 045 | `L04-045` | 4-state one-hot-ish stepper | clk,rst,go | done, st |
| 046 | `L04-046` | 5-state one-hot-ish stepper | clk,rst,go | done, st |
| 047 | `L04-047` | 6-state one-hot-ish stepper | clk,rst,go | done, st |
| 048 | `L04-048` | 3-state one-hot-ish stepper | clk,rst,go | done, st |
| 049 | `L04-049` | 4-state one-hot-ish stepper | clk,rst,go | done, st |
| 050 | `L04-050` | 5-state one-hot-ish stepper | clk,rst,go | done, st |
| 051 | `L04-051` | 6-state one-hot-ish stepper | clk,rst,go | done, st |
| 052 | `L04-052` | 3-state one-hot-ish stepper | clk,rst,go | done, st |
| 053 | `L04-053` | 4-state one-hot-ish stepper | clk,rst,go | done, st |
| 054 | `L04-054` | 5-state one-hot-ish stepper | clk,rst,go | done, st |
| 055 | `L04-055` | 6-state one-hot-ish stepper | clk,rst,go | done, st |
| 056 | `L04-056` | 3-state one-hot-ish stepper | clk,rst,go | done, st |
| 057 | `L04-057` | 4-state one-hot-ish stepper | clk,rst,go | done, st |
| 058 | `L04-058` | 5-state one-hot-ish stepper | clk,rst,go | done, st |
| 059 | `L04-059` | 6-state one-hot-ish stepper | clk,rst,go | done, st |
| 060 | `L04-060` | 3-state one-hot-ish stepper | clk,rst,go | done, st |
| 061 | `L04-061` | 4-state one-hot-ish stepper | clk,rst,go | done, st |
| 062 | `L04-062` | 5-state one-hot-ish stepper | clk,rst,go | done, st |
| 063 | `L04-063` | 6-state one-hot-ish stepper | clk,rst,go | done, st |
| 064 | `L04-064` | 3-state one-hot-ish stepper | clk,rst,go | done, st |
| 065 | `L04-065` | 4-state one-hot-ish stepper | clk,rst,go | done, st |
| 066 | `L04-066` | 5-state one-hot-ish stepper | clk,rst,go | done, st |
| 067 | `L04-067` | 6-state one-hot-ish stepper | clk,rst,go | done, st |
| 068 | `L04-068` | 3-state one-hot-ish stepper | clk,rst,go | done, st |
| 069 | `L04-069` | 4-state one-hot-ish stepper | clk,rst,go | done, st |
| 070 | `L04-070` | 5-state one-hot-ish stepper | clk,rst,go | done, st |
| 071 | `L04-071` | 6-state one-hot-ish stepper | clk,rst,go | done, st |
| 072 | `L04-072` | 3-state one-hot-ish stepper | clk,rst,go | done, st |
| 073 | `L04-073` | 4-state one-hot-ish stepper | clk,rst,go | done, st |
| 074 | `L04-074` | 5-state one-hot-ish stepper | clk,rst,go | done, st |
| 075 | `L04-075` | 6-state one-hot-ish stepper | clk,rst,go | done, st |
| 076 | `L04-076` | 3-state one-hot-ish stepper | clk,rst,go | done, st |
| 077 | `L04-077` | 4-state one-hot-ish stepper | clk,rst,go | done, st |
| 078 | `L04-078` | 5-state one-hot-ish stepper | clk,rst,go | done, st |
| 079 | `L04-079` | 6-state one-hot-ish stepper | clk,rst,go | done, st |
| 080 | `L04-080` | 3-state one-hot-ish stepper | clk,rst,go | done, st |
| 081 | `L04-081` | 4-state one-hot-ish stepper | clk,rst,go | done, st |
| 082 | `L04-082` | 5-state one-hot-ish stepper | clk,rst,go | done, st |
| 083 | `L04-083` | 6-state one-hot-ish stepper | clk,rst,go | done, st |
| 084 | `L04-084` | 3-state one-hot-ish stepper | clk,rst,go | done, st |
| 085 | `L04-085` | 4-state one-hot-ish stepper | clk,rst,go | done, st |
| 086 | `L04-086` | 5-state one-hot-ish stepper | clk,rst,go | done, st |
| 087 | `L04-087` | 6-state one-hot-ish stepper | clk,rst,go | done, st |
| 088 | `L04-088` | 3-state one-hot-ish stepper | clk,rst,go | done, st |
| 089 | `L04-089` | 4-state one-hot-ish stepper | clk,rst,go | done, st |
| 090 | `L04-090` | 5-state one-hot-ish stepper | clk,rst,go | done, st |
| 091 | `L04-091` | 6-state one-hot-ish stepper | clk,rst,go | done, st |
| 092 | `L04-092` | 3-state one-hot-ish stepper | clk,rst,go | done, st |
| 093 | `L04-093` | 4-state one-hot-ish stepper | clk,rst,go | done, st |
| 094 | `L04-094` | 5-state one-hot-ish stepper | clk,rst,go | done, st |
| 095 | `L04-095` | 6-state one-hot-ish stepper | clk,rst,go | done, st |
| 096 | `L04-096` | 3-state one-hot-ish stepper | clk,rst,go | done, st |
| 097 | `L04-097` | 4-state one-hot-ish stepper | clk,rst,go | done, st |
| 098 | `L04-098` | 5-state one-hot-ish stepper | clk,rst,go | done, st |
| 099 | `L04-099` | 6-state one-hot-ish stepper | clk,rst,go | done, st |
| 100 | `L04-100` | 3-state one-hot-ish stepper | clk,rst,go | done, st |

## L05 — Medium (100)

| # | Id | Title | I | O |
|---|---|---|---|---|
| 001 | `L05-001` | 16x8 single-port RAM | clk, we, addr, wdata | rdata |
| 002 | `L05-002` | Register file 8x8 1W2R | clk, we, wa, ra1, ra2, wd | rd1,rd2 |
| 003 | `L05-003` | Sync FIFO 8x8 | clk,rst, wr, rd, wdata | rdata, empty, full |
| 004 | `L05-004` | ROM 8-entry (boot vectors) | addr[2:0] | data[15:0] |
| 005 | `L05-005` | Stack LIFO 8x8 | clk,rst, push, pop, wdata | rdata, empty |
| 006 | `L05-006` | 4x8 RAM drill | clk,we,addr,wdata | rdata |
| 007 | `L05-007` | 5x8 RAM drill | clk,we,addr,wdata | rdata |
| 008 | `L05-008` | 6x8 RAM drill | clk,we,addr,wdata | rdata |
| 009 | `L05-009` | 7x8 RAM drill | clk,we,addr,wdata | rdata |
| 010 | `L05-010` | 8x8 RAM drill | clk,we,addr,wdata | rdata |
| 011 | `L05-011` | 4x8 RAM drill | clk,we,addr,wdata | rdata |
| 012 | `L05-012` | 5x8 RAM drill | clk,we,addr,wdata | rdata |
| 013 | `L05-013` | 6x8 RAM drill | clk,we,addr,wdata | rdata |
| 014 | `L05-014` | 7x8 RAM drill | clk,we,addr,wdata | rdata |
| 015 | `L05-015` | 8x8 RAM drill | clk,we,addr,wdata | rdata |
| 016 | `L05-016` | 4x8 RAM drill | clk,we,addr,wdata | rdata |
| 017 | `L05-017` | 5x8 RAM drill | clk,we,addr,wdata | rdata |
| 018 | `L05-018` | 6x8 RAM drill | clk,we,addr,wdata | rdata |
| 019 | `L05-019` | 7x8 RAM drill | clk,we,addr,wdata | rdata |
| 020 | `L05-020` | 8x8 RAM drill | clk,we,addr,wdata | rdata |
| 021 | `L05-021` | 4x8 RAM drill | clk,we,addr,wdata | rdata |
| 022 | `L05-022` | 5x8 RAM drill | clk,we,addr,wdata | rdata |
| 023 | `L05-023` | 6x8 RAM drill | clk,we,addr,wdata | rdata |
| 024 | `L05-024` | 7x8 RAM drill | clk,we,addr,wdata | rdata |
| 025 | `L05-025` | 8x8 RAM drill | clk,we,addr,wdata | rdata |
| 026 | `L05-026` | 4x8 RAM drill | clk,we,addr,wdata | rdata |
| 027 | `L05-027` | 5x8 RAM drill | clk,we,addr,wdata | rdata |
| 028 | `L05-028` | 6x8 RAM drill | clk,we,addr,wdata | rdata |
| 029 | `L05-029` | 7x8 RAM drill | clk,we,addr,wdata | rdata |
| 030 | `L05-030` | 8x8 RAM drill | clk,we,addr,wdata | rdata |
| 031 | `L05-031` | 4x8 RAM drill | clk,we,addr,wdata | rdata |
| 032 | `L05-032` | 5x8 RAM drill | clk,we,addr,wdata | rdata |
| 033 | `L05-033` | 6x8 RAM drill | clk,we,addr,wdata | rdata |
| 034 | `L05-034` | 7x8 RAM drill | clk,we,addr,wdata | rdata |
| 035 | `L05-035` | 8x8 RAM drill | clk,we,addr,wdata | rdata |
| 036 | `L05-036` | 4x8 RAM drill | clk,we,addr,wdata | rdata |
| 037 | `L05-037` | 5x8 RAM drill | clk,we,addr,wdata | rdata |
| 038 | `L05-038` | 6x8 RAM drill | clk,we,addr,wdata | rdata |
| 039 | `L05-039` | 7x8 RAM drill | clk,we,addr,wdata | rdata |
| 040 | `L05-040` | 8x8 RAM drill | clk,we,addr,wdata | rdata |
| 041 | `L05-041` | 4x8 RAM drill | clk,we,addr,wdata | rdata |
| 042 | `L05-042` | 5x8 RAM drill | clk,we,addr,wdata | rdata |
| 043 | `L05-043` | 6x8 RAM drill | clk,we,addr,wdata | rdata |
| 044 | `L05-044` | 7x8 RAM drill | clk,we,addr,wdata | rdata |
| 045 | `L05-045` | 8x8 RAM drill | clk,we,addr,wdata | rdata |
| 046 | `L05-046` | 4x8 RAM drill | clk,we,addr,wdata | rdata |
| 047 | `L05-047` | 5x8 RAM drill | clk,we,addr,wdata | rdata |
| 048 | `L05-048` | 6x8 RAM drill | clk,we,addr,wdata | rdata |
| 049 | `L05-049` | 7x8 RAM drill | clk,we,addr,wdata | rdata |
| 050 | `L05-050` | 8x8 RAM drill | clk,we,addr,wdata | rdata |
| 051 | `L05-051` | 4x8 RAM drill | clk,we,addr,wdata | rdata |
| 052 | `L05-052` | 5x8 RAM drill | clk,we,addr,wdata | rdata |
| 053 | `L05-053` | 6x8 RAM drill | clk,we,addr,wdata | rdata |
| 054 | `L05-054` | 7x8 RAM drill | clk,we,addr,wdata | rdata |
| 055 | `L05-055` | 8x8 RAM drill | clk,we,addr,wdata | rdata |
| 056 | `L05-056` | 4x8 RAM drill | clk,we,addr,wdata | rdata |
| 057 | `L05-057` | 5x8 RAM drill | clk,we,addr,wdata | rdata |
| 058 | `L05-058` | 6x8 RAM drill | clk,we,addr,wdata | rdata |
| 059 | `L05-059` | 7x8 RAM drill | clk,we,addr,wdata | rdata |
| 060 | `L05-060` | 8x8 RAM drill | clk,we,addr,wdata | rdata |
| 061 | `L05-061` | 4x8 RAM drill | clk,we,addr,wdata | rdata |
| 062 | `L05-062` | 5x8 RAM drill | clk,we,addr,wdata | rdata |
| 063 | `L05-063` | 6x8 RAM drill | clk,we,addr,wdata | rdata |
| 064 | `L05-064` | 7x8 RAM drill | clk,we,addr,wdata | rdata |
| 065 | `L05-065` | 8x8 RAM drill | clk,we,addr,wdata | rdata |
| 066 | `L05-066` | 4x8 RAM drill | clk,we,addr,wdata | rdata |
| 067 | `L05-067` | 5x8 RAM drill | clk,we,addr,wdata | rdata |
| 068 | `L05-068` | 6x8 RAM drill | clk,we,addr,wdata | rdata |
| 069 | `L05-069` | 7x8 RAM drill | clk,we,addr,wdata | rdata |
| 070 | `L05-070` | 8x8 RAM drill | clk,we,addr,wdata | rdata |
| 071 | `L05-071` | 4x8 RAM drill | clk,we,addr,wdata | rdata |
| 072 | `L05-072` | 5x8 RAM drill | clk,we,addr,wdata | rdata |
| 073 | `L05-073` | 6x8 RAM drill | clk,we,addr,wdata | rdata |
| 074 | `L05-074` | 7x8 RAM drill | clk,we,addr,wdata | rdata |
| 075 | `L05-075` | 8x8 RAM drill | clk,we,addr,wdata | rdata |
| 076 | `L05-076` | 4x8 RAM drill | clk,we,addr,wdata | rdata |
| 077 | `L05-077` | 5x8 RAM drill | clk,we,addr,wdata | rdata |
| 078 | `L05-078` | 6x8 RAM drill | clk,we,addr,wdata | rdata |
| 079 | `L05-079` | 7x8 RAM drill | clk,we,addr,wdata | rdata |
| 080 | `L05-080` | 8x8 RAM drill | clk,we,addr,wdata | rdata |
| 081 | `L05-081` | 4x8 RAM drill | clk,we,addr,wdata | rdata |
| 082 | `L05-082` | 5x8 RAM drill | clk,we,addr,wdata | rdata |
| 083 | `L05-083` | 6x8 RAM drill | clk,we,addr,wdata | rdata |
| 084 | `L05-084` | 7x8 RAM drill | clk,we,addr,wdata | rdata |
| 085 | `L05-085` | 8x8 RAM drill | clk,we,addr,wdata | rdata |
| 086 | `L05-086` | 4x8 RAM drill | clk,we,addr,wdata | rdata |
| 087 | `L05-087` | 5x8 RAM drill | clk,we,addr,wdata | rdata |
| 088 | `L05-088` | 6x8 RAM drill | clk,we,addr,wdata | rdata |
| 089 | `L05-089` | 7x8 RAM drill | clk,we,addr,wdata | rdata |
| 090 | `L05-090` | 8x8 RAM drill | clk,we,addr,wdata | rdata |
| 091 | `L05-091` | 4x8 RAM drill | clk,we,addr,wdata | rdata |
| 092 | `L05-092` | 5x8 RAM drill | clk,we,addr,wdata | rdata |
| 093 | `L05-093` | 6x8 RAM drill | clk,we,addr,wdata | rdata |
| 094 | `L05-094` | 7x8 RAM drill | clk,we,addr,wdata | rdata |
| 095 | `L05-095` | 8x8 RAM drill | clk,we,addr,wdata | rdata |
| 096 | `L05-096` | 4x8 RAM drill | clk,we,addr,wdata | rdata |
| 097 | `L05-097` | 5x8 RAM drill | clk,we,addr,wdata | rdata |
| 098 | `L05-098` | 6x8 RAM drill | clk,we,addr,wdata | rdata |
| 099 | `L05-099` | 7x8 RAM drill | clk,we,addr,wdata | rdata |
| 100 | `L05-100` | 8x8 RAM drill | clk,we,addr,wdata | rdata |

## L06 — Hard (99)

| # | Id | Title | I | O |
|---|---|---|---|---|
| 001 | `L06-001` | UART TX 8N1 (lab baud=1 clock/bit) | clk,rst,start,data | tx,busy |
| 002 | `L06-002` | SPI master 8-bit (mode 0) | clk,rst, go, dout | sclk, mosi, done, din_reg |
| 003 | `L06-003` | PWM GPIO pin | clk,rst,duty[3:0] | pin |
| 005 | `L06-005` | GPIO output register (MMIO) | clk,rst, we, wdata | gpio_out |
| 006 | `L06-006` | Baud tick DIV=2 | clk,rst | tick |
| 007 | `L06-007` | Baud tick DIV=3 | clk,rst | tick |
| 008 | `L06-008` | Baud tick DIV=4 | clk,rst | tick |
| 009 | `L06-009` | Baud tick DIV=5 | clk,rst | tick |
| 010 | `L06-010` | Baud tick DIV=6 | clk,rst | tick |
| 011 | `L06-011` | Baud tick DIV=7 | clk,rst | tick |
| 012 | `L06-012` | Baud tick DIV=8 | clk,rst | tick |
| 013 | `L06-013` | Baud tick DIV=9 | clk,rst | tick |
| 014 | `L06-014` | Baud tick DIV=2 | clk,rst | tick |
| 015 | `L06-015` | Baud tick DIV=3 | clk,rst | tick |
| 016 | `L06-016` | Baud tick DIV=4 | clk,rst | tick |
| 017 | `L06-017` | Baud tick DIV=5 | clk,rst | tick |
| 018 | `L06-018` | Baud tick DIV=6 | clk,rst | tick |
| 019 | `L06-019` | Baud tick DIV=7 | clk,rst | tick |
| 020 | `L06-020` | Baud tick DIV=8 | clk,rst | tick |
| 021 | `L06-021` | Baud tick DIV=9 | clk,rst | tick |
| 022 | `L06-022` | Baud tick DIV=2 | clk,rst | tick |
| 023 | `L06-023` | Baud tick DIV=3 | clk,rst | tick |
| 024 | `L06-024` | Baud tick DIV=4 | clk,rst | tick |
| 025 | `L06-025` | Baud tick DIV=5 | clk,rst | tick |
| 026 | `L06-026` | Baud tick DIV=6 | clk,rst | tick |
| 027 | `L06-027` | Baud tick DIV=7 | clk,rst | tick |
| 028 | `L06-028` | Baud tick DIV=8 | clk,rst | tick |
| 029 | `L06-029` | Baud tick DIV=9 | clk,rst | tick |
| 030 | `L06-030` | Baud tick DIV=2 | clk,rst | tick |
| 031 | `L06-031` | Baud tick DIV=3 | clk,rst | tick |
| 032 | `L06-032` | Baud tick DIV=4 | clk,rst | tick |
| 033 | `L06-033` | Baud tick DIV=5 | clk,rst | tick |
| 034 | `L06-034` | Baud tick DIV=6 | clk,rst | tick |
| 035 | `L06-035` | Baud tick DIV=7 | clk,rst | tick |
| 036 | `L06-036` | Baud tick DIV=8 | clk,rst | tick |
| 037 | `L06-037` | Baud tick DIV=9 | clk,rst | tick |
| 038 | `L06-038` | Baud tick DIV=2 | clk,rst | tick |
| 039 | `L06-039` | Baud tick DIV=3 | clk,rst | tick |
| 040 | `L06-040` | Baud tick DIV=4 | clk,rst | tick |
| 041 | `L06-041` | Baud tick DIV=5 | clk,rst | tick |
| 042 | `L06-042` | Baud tick DIV=6 | clk,rst | tick |
| 043 | `L06-043` | Baud tick DIV=7 | clk,rst | tick |
| 044 | `L06-044` | Baud tick DIV=8 | clk,rst | tick |
| 045 | `L06-045` | Baud tick DIV=9 | clk,rst | tick |
| 046 | `L06-046` | Baud tick DIV=2 | clk,rst | tick |
| 047 | `L06-047` | Baud tick DIV=3 | clk,rst | tick |
| 048 | `L06-048` | Baud tick DIV=4 | clk,rst | tick |
| 049 | `L06-049` | Baud tick DIV=5 | clk,rst | tick |
| 050 | `L06-050` | Baud tick DIV=6 | clk,rst | tick |
| 051 | `L06-051` | Baud tick DIV=7 | clk,rst | tick |
| 052 | `L06-052` | Baud tick DIV=8 | clk,rst | tick |
| 053 | `L06-053` | Baud tick DIV=9 | clk,rst | tick |
| 054 | `L06-054` | Baud tick DIV=2 | clk,rst | tick |
| 055 | `L06-055` | Baud tick DIV=3 | clk,rst | tick |
| 056 | `L06-056` | Baud tick DIV=4 | clk,rst | tick |
| 057 | `L06-057` | Baud tick DIV=5 | clk,rst | tick |
| 058 | `L06-058` | Baud tick DIV=6 | clk,rst | tick |
| 059 | `L06-059` | Baud tick DIV=7 | clk,rst | tick |
| 060 | `L06-060` | Baud tick DIV=8 | clk,rst | tick |
| 061 | `L06-061` | Baud tick DIV=9 | clk,rst | tick |
| 062 | `L06-062` | Baud tick DIV=2 | clk,rst | tick |
| 063 | `L06-063` | Baud tick DIV=3 | clk,rst | tick |
| 064 | `L06-064` | Baud tick DIV=4 | clk,rst | tick |
| 065 | `L06-065` | Baud tick DIV=5 | clk,rst | tick |
| 066 | `L06-066` | Baud tick DIV=6 | clk,rst | tick |
| 067 | `L06-067` | Baud tick DIV=7 | clk,rst | tick |
| 068 | `L06-068` | Baud tick DIV=8 | clk,rst | tick |
| 069 | `L06-069` | Baud tick DIV=9 | clk,rst | tick |
| 070 | `L06-070` | Baud tick DIV=2 | clk,rst | tick |
| 071 | `L06-071` | Baud tick DIV=3 | clk,rst | tick |
| 072 | `L06-072` | Baud tick DIV=4 | clk,rst | tick |
| 073 | `L06-073` | Baud tick DIV=5 | clk,rst | tick |
| 074 | `L06-074` | Baud tick DIV=6 | clk,rst | tick |
| 075 | `L06-075` | Baud tick DIV=7 | clk,rst | tick |
| 076 | `L06-076` | Baud tick DIV=8 | clk,rst | tick |
| 077 | `L06-077` | Baud tick DIV=9 | clk,rst | tick |
| 078 | `L06-078` | Baud tick DIV=2 | clk,rst | tick |
| 079 | `L06-079` | Baud tick DIV=3 | clk,rst | tick |
| 080 | `L06-080` | Baud tick DIV=4 | clk,rst | tick |
| 081 | `L06-081` | Baud tick DIV=5 | clk,rst | tick |
| 082 | `L06-082` | Baud tick DIV=6 | clk,rst | tick |
| 083 | `L06-083` | Baud tick DIV=7 | clk,rst | tick |
| 084 | `L06-084` | Baud tick DIV=8 | clk,rst | tick |
| 085 | `L06-085` | Baud tick DIV=9 | clk,rst | tick |
| 086 | `L06-086` | Baud tick DIV=2 | clk,rst | tick |
| 087 | `L06-087` | Baud tick DIV=3 | clk,rst | tick |
| 088 | `L06-088` | Baud tick DIV=4 | clk,rst | tick |
| 089 | `L06-089` | Baud tick DIV=5 | clk,rst | tick |
| 090 | `L06-090` | Baud tick DIV=6 | clk,rst | tick |
| 091 | `L06-091` | Baud tick DIV=7 | clk,rst | tick |
| 092 | `L06-092` | Baud tick DIV=8 | clk,rst | tick |
| 093 | `L06-093` | Baud tick DIV=9 | clk,rst | tick |
| 094 | `L06-094` | Baud tick DIV=2 | clk,rst | tick |
| 095 | `L06-095` | Baud tick DIV=3 | clk,rst | tick |
| 096 | `L06-096` | Baud tick DIV=4 | clk,rst | tick |
| 097 | `L06-097` | Baud tick DIV=5 | clk,rst | tick |
| 098 | `L06-098` | Baud tick DIV=6 | clk,rst | tick |
| 099 | `L06-099` | Baud tick DIV=7 | clk,rst | tick |
| 100 | `L06-100` | Baud tick DIV=8 | clk,rst | tick |

## L07 — Hard (100)

| # | Id | Title | I | O |
|---|---|---|---|---|
| 001 | `L07-001` | 4-bit PC + increment | clk,rst, load, tgt | pc |
| 002 | `L07-002` | Instruction decode Pico-like | ir[15:0] | op,rd,rs,rt,imm |
| 003 | `L07-003` | ALU + writeback (one issue) | clk,rst, we, op, a, b | y |
| 004 | `L07-004` | Tiny 3-instruction CPU (LDI/ADD/OUT) | clk,rst | gpio, pc |
| 005 | `L07-005` | Accumulator PC-less drill init=1 | clk,rst | acc |
| 006 | `L07-006` | Accumulator PC-less drill init=4 | clk,rst | acc |
| 007 | `L07-007` | Accumulator PC-less drill init=7 | clk,rst | acc |
| 008 | `L07-008` | Accumulator PC-less drill init=10 | clk,rst | acc |
| 009 | `L07-009` | Accumulator PC-less drill init=13 | clk,rst | acc |
| 010 | `L07-010` | Accumulator PC-less drill init=16 | clk,rst | acc |
| 011 | `L07-011` | Accumulator PC-less drill init=19 | clk,rst | acc |
| 012 | `L07-012` | Accumulator PC-less drill init=22 | clk,rst | acc |
| 013 | `L07-013` | Accumulator PC-less drill init=25 | clk,rst | acc |
| 014 | `L07-014` | Accumulator PC-less drill init=28 | clk,rst | acc |
| 015 | `L07-015` | Accumulator PC-less drill init=31 | clk,rst | acc |
| 016 | `L07-016` | Accumulator PC-less drill init=34 | clk,rst | acc |
| 017 | `L07-017` | Accumulator PC-less drill init=37 | clk,rst | acc |
| 018 | `L07-018` | Accumulator PC-less drill init=40 | clk,rst | acc |
| 019 | `L07-019` | Accumulator PC-less drill init=43 | clk,rst | acc |
| 020 | `L07-020` | Accumulator PC-less drill init=46 | clk,rst | acc |
| 021 | `L07-021` | Accumulator PC-less drill init=49 | clk,rst | acc |
| 022 | `L07-022` | Accumulator PC-less drill init=52 | clk,rst | acc |
| 023 | `L07-023` | Accumulator PC-less drill init=55 | clk,rst | acc |
| 024 | `L07-024` | Accumulator PC-less drill init=58 | clk,rst | acc |
| 025 | `L07-025` | Accumulator PC-less drill init=61 | clk,rst | acc |
| 026 | `L07-026` | Accumulator PC-less drill init=64 | clk,rst | acc |
| 027 | `L07-027` | Accumulator PC-less drill init=67 | clk,rst | acc |
| 028 | `L07-028` | Accumulator PC-less drill init=70 | clk,rst | acc |
| 029 | `L07-029` | Accumulator PC-less drill init=73 | clk,rst | acc |
| 030 | `L07-030` | Accumulator PC-less drill init=76 | clk,rst | acc |
| 031 | `L07-031` | Accumulator PC-less drill init=79 | clk,rst | acc |
| 032 | `L07-032` | Accumulator PC-less drill init=82 | clk,rst | acc |
| 033 | `L07-033` | Accumulator PC-less drill init=85 | clk,rst | acc |
| 034 | `L07-034` | Accumulator PC-less drill init=88 | clk,rst | acc |
| 035 | `L07-035` | Accumulator PC-less drill init=91 | clk,rst | acc |
| 036 | `L07-036` | Accumulator PC-less drill init=94 | clk,rst | acc |
| 037 | `L07-037` | Accumulator PC-less drill init=97 | clk,rst | acc |
| 038 | `L07-038` | Accumulator PC-less drill init=100 | clk,rst | acc |
| 039 | `L07-039` | Accumulator PC-less drill init=103 | clk,rst | acc |
| 040 | `L07-040` | Accumulator PC-less drill init=106 | clk,rst | acc |
| 041 | `L07-041` | Accumulator PC-less drill init=109 | clk,rst | acc |
| 042 | `L07-042` | Accumulator PC-less drill init=112 | clk,rst | acc |
| 043 | `L07-043` | Accumulator PC-less drill init=115 | clk,rst | acc |
| 044 | `L07-044` | Accumulator PC-less drill init=118 | clk,rst | acc |
| 045 | `L07-045` | Accumulator PC-less drill init=121 | clk,rst | acc |
| 046 | `L07-046` | Accumulator PC-less drill init=124 | clk,rst | acc |
| 047 | `L07-047` | Accumulator PC-less drill init=127 | clk,rst | acc |
| 048 | `L07-048` | Accumulator PC-less drill init=130 | clk,rst | acc |
| 049 | `L07-049` | Accumulator PC-less drill init=133 | clk,rst | acc |
| 050 | `L07-050` | Accumulator PC-less drill init=136 | clk,rst | acc |
| 051 | `L07-051` | Accumulator PC-less drill init=139 | clk,rst | acc |
| 052 | `L07-052` | Accumulator PC-less drill init=142 | clk,rst | acc |
| 053 | `L07-053` | Accumulator PC-less drill init=145 | clk,rst | acc |
| 054 | `L07-054` | Accumulator PC-less drill init=148 | clk,rst | acc |
| 055 | `L07-055` | Accumulator PC-less drill init=151 | clk,rst | acc |
| 056 | `L07-056` | Accumulator PC-less drill init=154 | clk,rst | acc |
| 057 | `L07-057` | Accumulator PC-less drill init=157 | clk,rst | acc |
| 058 | `L07-058` | Accumulator PC-less drill init=160 | clk,rst | acc |
| 059 | `L07-059` | Accumulator PC-less drill init=163 | clk,rst | acc |
| 060 | `L07-060` | Accumulator PC-less drill init=166 | clk,rst | acc |
| 061 | `L07-061` | Accumulator PC-less drill init=169 | clk,rst | acc |
| 062 | `L07-062` | Accumulator PC-less drill init=172 | clk,rst | acc |
| 063 | `L07-063` | Accumulator PC-less drill init=175 | clk,rst | acc |
| 064 | `L07-064` | Accumulator PC-less drill init=178 | clk,rst | acc |
| 065 | `L07-065` | Accumulator PC-less drill init=181 | clk,rst | acc |
| 066 | `L07-066` | Accumulator PC-less drill init=184 | clk,rst | acc |
| 067 | `L07-067` | Accumulator PC-less drill init=187 | clk,rst | acc |
| 068 | `L07-068` | Accumulator PC-less drill init=190 | clk,rst | acc |
| 069 | `L07-069` | Accumulator PC-less drill init=193 | clk,rst | acc |
| 070 | `L07-070` | Accumulator PC-less drill init=196 | clk,rst | acc |
| 071 | `L07-071` | Accumulator PC-less drill init=199 | clk,rst | acc |
| 072 | `L07-072` | Accumulator PC-less drill init=202 | clk,rst | acc |
| 073 | `L07-073` | Accumulator PC-less drill init=205 | clk,rst | acc |
| 074 | `L07-074` | Accumulator PC-less drill init=208 | clk,rst | acc |
| 075 | `L07-075` | Accumulator PC-less drill init=211 | clk,rst | acc |
| 076 | `L07-076` | Accumulator PC-less drill init=214 | clk,rst | acc |
| 077 | `L07-077` | Accumulator PC-less drill init=217 | clk,rst | acc |
| 078 | `L07-078` | Accumulator PC-less drill init=220 | clk,rst | acc |
| 079 | `L07-079` | Accumulator PC-less drill init=223 | clk,rst | acc |
| 080 | `L07-080` | Accumulator PC-less drill init=226 | clk,rst | acc |
| 081 | `L07-081` | Accumulator PC-less drill init=229 | clk,rst | acc |
| 082 | `L07-082` | Accumulator PC-less drill init=232 | clk,rst | acc |
| 083 | `L07-083` | Accumulator PC-less drill init=235 | clk,rst | acc |
| 084 | `L07-084` | Accumulator PC-less drill init=238 | clk,rst | acc |
| 085 | `L07-085` | Accumulator PC-less drill init=241 | clk,rst | acc |
| 086 | `L07-086` | Accumulator PC-less drill init=244 | clk,rst | acc |
| 087 | `L07-087` | Accumulator PC-less drill init=247 | clk,rst | acc |
| 088 | `L07-088` | Accumulator PC-less drill init=250 | clk,rst | acc |
| 089 | `L07-089` | Accumulator PC-less drill init=253 | clk,rst | acc |
| 090 | `L07-090` | Accumulator PC-less drill init=0 | clk,rst | acc |
| 091 | `L07-091` | Accumulator PC-less drill init=3 | clk,rst | acc |
| 092 | `L07-092` | Accumulator PC-less drill init=6 | clk,rst | acc |
| 093 | `L07-093` | Accumulator PC-less drill init=9 | clk,rst | acc |
| 094 | `L07-094` | Accumulator PC-less drill init=12 | clk,rst | acc |
| 095 | `L07-095` | Accumulator PC-less drill init=15 | clk,rst | acc |
| 096 | `L07-096` | Accumulator PC-less drill init=18 | clk,rst | acc |
| 097 | `L07-097` | Accumulator PC-less drill init=21 | clk,rst | acc |
| 098 | `L07-098` | Accumulator PC-less drill init=24 | clk,rst | acc |
| 099 | `L07-099` | Accumulator PC-less drill init=27 | clk,rst | acc |
| 100 | `L07-100` | Accumulator PC-less drill init=30 | clk,rst | acc |

## L08 — Hard (100)

| # | Id | Title | I | O |
|---|---|---|---|---|
| 001 | `L08-001` | Wishbone-style GPIO slave | clk,rst, we, addr, data | gpio |
| 002 | `L08-002` | Address decoder 4 slaves | addr[7:0] | sel[3:0] |
| 003 | `L08-003` | Round-robin arbiter 2 masters | clk,rst, r0, r1 | g0,g1 |
| 004 | `L08-004` | AXI-Lite AW handshake (sketch) | clk,rst, awvalid, awready_force | awready, latched |
| 005 | `L08-005` | MMIO UART TX register | clk,rst, we, wdata | start, data |
| 006 | `L08-006` | MMIO map hit 0x00 | we,addr,data | reg0 |
| 007 | `L08-007` | MMIO map hit 0x00 | we,addr,data | reg0 |
| 008 | `L08-008` | MMIO map hit 0x00 | we,addr,data | reg0 |
| 009 | `L08-009` | MMIO map hit 0x00 | we,addr,data | reg0 |
| 010 | `L08-010` | MMIO map hit 0x00 | we,addr,data | reg0 |
| 011 | `L08-011` | MMIO map hit 0x00 | we,addr,data | reg0 |
| 012 | `L08-012` | MMIO map hit 0x00 | we,addr,data | reg0 |
| 013 | `L08-013` | MMIO map hit 0x00 | we,addr,data | reg0 |
| 014 | `L08-014` | MMIO map hit 0x00 | we,addr,data | reg0 |
| 015 | `L08-015` | MMIO map hit 0x00 | we,addr,data | reg0 |
| 016 | `L08-016` | MMIO map hit 0x00 | we,addr,data | reg0 |
| 017 | `L08-017` | MMIO map hit 0x00 | we,addr,data | reg0 |
| 018 | `L08-018` | MMIO map hit 0x00 | we,addr,data | reg0 |
| 019 | `L08-019` | MMIO map hit 0x00 | we,addr,data | reg0 |
| 020 | `L08-020` | MMIO map hit 0x00 | we,addr,data | reg0 |
| 021 | `L08-021` | MMIO map hit 0x00 | we,addr,data | reg0 |
| 022 | `L08-022` | MMIO map hit 0x10 | we,addr,data | reg0 |
| 023 | `L08-023` | MMIO map hit 0x10 | we,addr,data | reg0 |
| 024 | `L08-024` | MMIO map hit 0x10 | we,addr,data | reg0 |
| 025 | `L08-025` | MMIO map hit 0x10 | we,addr,data | reg0 |
| 026 | `L08-026` | MMIO map hit 0x10 | we,addr,data | reg0 |
| 027 | `L08-027` | MMIO map hit 0x10 | we,addr,data | reg0 |
| 028 | `L08-028` | MMIO map hit 0x10 | we,addr,data | reg0 |
| 029 | `L08-029` | MMIO map hit 0x10 | we,addr,data | reg0 |
| 030 | `L08-030` | MMIO map hit 0x10 | we,addr,data | reg0 |
| 031 | `L08-031` | MMIO map hit 0x10 | we,addr,data | reg0 |
| 032 | `L08-032` | MMIO map hit 0x10 | we,addr,data | reg0 |
| 033 | `L08-033` | MMIO map hit 0x10 | we,addr,data | reg0 |
| 034 | `L08-034` | MMIO map hit 0x10 | we,addr,data | reg0 |
| 035 | `L08-035` | MMIO map hit 0x10 | we,addr,data | reg0 |
| 036 | `L08-036` | MMIO map hit 0x10 | we,addr,data | reg0 |
| 037 | `L08-037` | MMIO map hit 0x10 | we,addr,data | reg0 |
| 038 | `L08-038` | MMIO map hit 0x20 | we,addr,data | reg0 |
| 039 | `L08-039` | MMIO map hit 0x20 | we,addr,data | reg0 |
| 040 | `L08-040` | MMIO map hit 0x20 | we,addr,data | reg0 |
| 041 | `L08-041` | MMIO map hit 0x20 | we,addr,data | reg0 |
| 042 | `L08-042` | MMIO map hit 0x20 | we,addr,data | reg0 |
| 043 | `L08-043` | MMIO map hit 0x20 | we,addr,data | reg0 |
| 044 | `L08-044` | MMIO map hit 0x20 | we,addr,data | reg0 |
| 045 | `L08-045` | MMIO map hit 0x20 | we,addr,data | reg0 |
| 046 | `L08-046` | MMIO map hit 0x20 | we,addr,data | reg0 |
| 047 | `L08-047` | MMIO map hit 0x20 | we,addr,data | reg0 |
| 048 | `L08-048` | MMIO map hit 0x20 | we,addr,data | reg0 |
| 049 | `L08-049` | MMIO map hit 0x20 | we,addr,data | reg0 |
| 050 | `L08-050` | MMIO map hit 0x20 | we,addr,data | reg0 |
| 051 | `L08-051` | MMIO map hit 0x20 | we,addr,data | reg0 |
| 052 | `L08-052` | MMIO map hit 0x20 | we,addr,data | reg0 |
| 053 | `L08-053` | MMIO map hit 0x20 | we,addr,data | reg0 |
| 054 | `L08-054` | MMIO map hit 0x30 | we,addr,data | reg0 |
| 055 | `L08-055` | MMIO map hit 0x30 | we,addr,data | reg0 |
| 056 | `L08-056` | MMIO map hit 0x30 | we,addr,data | reg0 |
| 057 | `L08-057` | MMIO map hit 0x30 | we,addr,data | reg0 |
| 058 | `L08-058` | MMIO map hit 0x30 | we,addr,data | reg0 |
| 059 | `L08-059` | MMIO map hit 0x30 | we,addr,data | reg0 |
| 060 | `L08-060` | MMIO map hit 0x30 | we,addr,data | reg0 |
| 061 | `L08-061` | MMIO map hit 0x30 | we,addr,data | reg0 |
| 062 | `L08-062` | MMIO map hit 0x30 | we,addr,data | reg0 |
| 063 | `L08-063` | MMIO map hit 0x30 | we,addr,data | reg0 |
| 064 | `L08-064` | MMIO map hit 0x30 | we,addr,data | reg0 |
| 065 | `L08-065` | MMIO map hit 0x30 | we,addr,data | reg0 |
| 066 | `L08-066` | MMIO map hit 0x30 | we,addr,data | reg0 |
| 067 | `L08-067` | MMIO map hit 0x30 | we,addr,data | reg0 |
| 068 | `L08-068` | MMIO map hit 0x30 | we,addr,data | reg0 |
| 069 | `L08-069` | MMIO map hit 0x30 | we,addr,data | reg0 |
| 070 | `L08-070` | MMIO map hit 0x40 | we,addr,data | reg0 |
| 071 | `L08-071` | MMIO map hit 0x40 | we,addr,data | reg0 |
| 072 | `L08-072` | MMIO map hit 0x40 | we,addr,data | reg0 |
| 073 | `L08-073` | MMIO map hit 0x40 | we,addr,data | reg0 |
| 074 | `L08-074` | MMIO map hit 0x40 | we,addr,data | reg0 |
| 075 | `L08-075` | MMIO map hit 0x40 | we,addr,data | reg0 |
| 076 | `L08-076` | MMIO map hit 0x40 | we,addr,data | reg0 |
| 077 | `L08-077` | MMIO map hit 0x40 | we,addr,data | reg0 |
| 078 | `L08-078` | MMIO map hit 0x40 | we,addr,data | reg0 |
| 079 | `L08-079` | MMIO map hit 0x40 | we,addr,data | reg0 |
| 080 | `L08-080` | MMIO map hit 0x40 | we,addr,data | reg0 |
| 081 | `L08-081` | MMIO map hit 0x40 | we,addr,data | reg0 |
| 082 | `L08-082` | MMIO map hit 0x40 | we,addr,data | reg0 |
| 083 | `L08-083` | MMIO map hit 0x40 | we,addr,data | reg0 |
| 084 | `L08-084` | MMIO map hit 0x40 | we,addr,data | reg0 |
| 085 | `L08-085` | MMIO map hit 0x40 | we,addr,data | reg0 |
| 086 | `L08-086` | MMIO map hit 0x50 | we,addr,data | reg0 |
| 087 | `L08-087` | MMIO map hit 0x50 | we,addr,data | reg0 |
| 088 | `L08-088` | MMIO map hit 0x50 | we,addr,data | reg0 |
| 089 | `L08-089` | MMIO map hit 0x50 | we,addr,data | reg0 |
| 090 | `L08-090` | MMIO map hit 0x50 | we,addr,data | reg0 |
| 091 | `L08-091` | MMIO map hit 0x50 | we,addr,data | reg0 |
| 092 | `L08-092` | MMIO map hit 0x50 | we,addr,data | reg0 |
| 093 | `L08-093` | MMIO map hit 0x50 | we,addr,data | reg0 |
| 094 | `L08-094` | MMIO map hit 0x50 | we,addr,data | reg0 |
| 095 | `L08-095` | MMIO map hit 0x50 | we,addr,data | reg0 |
| 096 | `L08-096` | MMIO map hit 0x50 | we,addr,data | reg0 |
| 097 | `L08-097` | MMIO map hit 0x50 | we,addr,data | reg0 |
| 098 | `L08-098` | MMIO map hit 0x50 | we,addr,data | reg0 |
| 099 | `L08-099` | MMIO map hit 0x50 | we,addr,data | reg0 |
| 100 | `L08-100` | MMIO map hit 0x50 | we,addr,data | reg0 |

## L09 — Expert (100)

| # | Id | Title | I | O |
|---|---|---|---|---|
| 001 | `L09-001` | TPU PE MAC (weight-stationary) | clk,rst, load_w, w, a, psum_in | psum_out, a_out |
| 002 | `L09-002` | 2x2 systolic wrapper (manual instances) | clk,rst, load, a0,a1, w00.. | c00,c01,c10,c11 |
| 003 | `L09-003` | ReLU INT16 | x[15:0] signed | y |
| 004 | `L09-004` | Reset synchronizer (async assert) | clk, rst_n_async | rst_n_sync |
| 005 | `L09-005` | ICG clock-gate latch style (combo AND) | clk, en | gclk |
| 006 | `L09-006` | Quantize 16→8 (sat+shift) | x[15:0] | q[7:0] |
| 007 | `L09-007` | ACC MAC width=4 | a,w | p |
| 008 | `L09-008` | ACC MAC width=5 | a,w | p |
| 009 | `L09-009` | ACC MAC width=6 | a,w | p |
| 010 | `L09-010` | ACC MAC width=7 | a,w | p |
| 011 | `L09-011` | ACC MAC width=8 | a,w | p |
| 012 | `L09-012` | ACC MAC width=4 | a,w | p |
| 013 | `L09-013` | ACC MAC width=5 | a,w | p |
| 014 | `L09-014` | ACC MAC width=6 | a,w | p |
| 015 | `L09-015` | ACC MAC width=7 | a,w | p |
| 016 | `L09-016` | ACC MAC width=8 | a,w | p |
| 017 | `L09-017` | ACC MAC width=4 | a,w | p |
| 018 | `L09-018` | ACC MAC width=5 | a,w | p |
| 019 | `L09-019` | ACC MAC width=6 | a,w | p |
| 020 | `L09-020` | ACC MAC width=7 | a,w | p |
| 021 | `L09-021` | ACC MAC width=8 | a,w | p |
| 022 | `L09-022` | ACC MAC width=4 | a,w | p |
| 023 | `L09-023` | ACC MAC width=5 | a,w | p |
| 024 | `L09-024` | ACC MAC width=6 | a,w | p |
| 025 | `L09-025` | ACC MAC width=7 | a,w | p |
| 026 | `L09-026` | ACC MAC width=8 | a,w | p |
| 027 | `L09-027` | ACC MAC width=4 | a,w | p |
| 028 | `L09-028` | ACC MAC width=5 | a,w | p |
| 029 | `L09-029` | ACC MAC width=6 | a,w | p |
| 030 | `L09-030` | ACC MAC width=7 | a,w | p |
| 031 | `L09-031` | ACC MAC width=8 | a,w | p |
| 032 | `L09-032` | ACC MAC width=4 | a,w | p |
| 033 | `L09-033` | ACC MAC width=5 | a,w | p |
| 034 | `L09-034` | ACC MAC width=6 | a,w | p |
| 035 | `L09-035` | ACC MAC width=7 | a,w | p |
| 036 | `L09-036` | ACC MAC width=8 | a,w | p |
| 037 | `L09-037` | ACC MAC width=4 | a,w | p |
| 038 | `L09-038` | ACC MAC width=5 | a,w | p |
| 039 | `L09-039` | ACC MAC width=6 | a,w | p |
| 040 | `L09-040` | ACC MAC width=7 | a,w | p |
| 041 | `L09-041` | ACC MAC width=8 | a,w | p |
| 042 | `L09-042` | ACC MAC width=4 | a,w | p |
| 043 | `L09-043` | ACC MAC width=5 | a,w | p |
| 044 | `L09-044` | ACC MAC width=6 | a,w | p |
| 045 | `L09-045` | ACC MAC width=7 | a,w | p |
| 046 | `L09-046` | ACC MAC width=8 | a,w | p |
| 047 | `L09-047` | ACC MAC width=4 | a,w | p |
| 048 | `L09-048` | ACC MAC width=5 | a,w | p |
| 049 | `L09-049` | ACC MAC width=6 | a,w | p |
| 050 | `L09-050` | ACC MAC width=7 | a,w | p |
| 051 | `L09-051` | ACC MAC width=8 | a,w | p |
| 052 | `L09-052` | ACC MAC width=4 | a,w | p |
| 053 | `L09-053` | ACC MAC width=5 | a,w | p |
| 054 | `L09-054` | ACC MAC width=6 | a,w | p |
| 055 | `L09-055` | ACC MAC width=7 | a,w | p |
| 056 | `L09-056` | ACC MAC width=8 | a,w | p |
| 057 | `L09-057` | ACC MAC width=4 | a,w | p |
| 058 | `L09-058` | ACC MAC width=5 | a,w | p |
| 059 | `L09-059` | ACC MAC width=6 | a,w | p |
| 060 | `L09-060` | ACC MAC width=7 | a,w | p |
| 061 | `L09-061` | ACC MAC width=8 | a,w | p |
| 062 | `L09-062` | ACC MAC width=4 | a,w | p |
| 063 | `L09-063` | ACC MAC width=5 | a,w | p |
| 064 | `L09-064` | ACC MAC width=6 | a,w | p |
| 065 | `L09-065` | ACC MAC width=7 | a,w | p |
| 066 | `L09-066` | ACC MAC width=8 | a,w | p |
| 067 | `L09-067` | ACC MAC width=4 | a,w | p |
| 068 | `L09-068` | ACC MAC width=5 | a,w | p |
| 069 | `L09-069` | ACC MAC width=6 | a,w | p |
| 070 | `L09-070` | ACC MAC width=7 | a,w | p |
| 071 | `L09-071` | ACC MAC width=8 | a,w | p |
| 072 | `L09-072` | ACC MAC width=4 | a,w | p |
| 073 | `L09-073` | ACC MAC width=5 | a,w | p |
| 074 | `L09-074` | ACC MAC width=6 | a,w | p |
| 075 | `L09-075` | ACC MAC width=7 | a,w | p |
| 076 | `L09-076` | ACC MAC width=8 | a,w | p |
| 077 | `L09-077` | ACC MAC width=4 | a,w | p |
| 078 | `L09-078` | ACC MAC width=5 | a,w | p |
| 079 | `L09-079` | ACC MAC width=6 | a,w | p |
| 080 | `L09-080` | ACC MAC width=7 | a,w | p |
| 081 | `L09-081` | ACC MAC width=8 | a,w | p |
| 082 | `L09-082` | ACC MAC width=4 | a,w | p |
| 083 | `L09-083` | ACC MAC width=5 | a,w | p |
| 084 | `L09-084` | ACC MAC width=6 | a,w | p |
| 085 | `L09-085` | ACC MAC width=7 | a,w | p |
| 086 | `L09-086` | ACC MAC width=8 | a,w | p |
| 087 | `L09-087` | ACC MAC width=4 | a,w | p |
| 088 | `L09-088` | ACC MAC width=5 | a,w | p |
| 089 | `L09-089` | ACC MAC width=6 | a,w | p |
| 090 | `L09-090` | ACC MAC width=7 | a,w | p |
| 091 | `L09-091` | ACC MAC width=8 | a,w | p |
| 092 | `L09-092` | ACC MAC width=4 | a,w | p |
| 093 | `L09-093` | ACC MAC width=5 | a,w | p |
| 094 | `L09-094` | ACC MAC width=6 | a,w | p |
| 095 | `L09-095` | ACC MAC width=7 | a,w | p |
| 096 | `L09-096` | ACC MAC width=8 | a,w | p |
| 097 | `L09-097` | ACC MAC width=4 | a,w | p |
| 098 | `L09-098` | ACC MAC width=5 | a,w | p |
| 099 | `L09-099` | ACC MAC width=6 | a,w | p |
| 100 | `L09-100` | ACC MAC width=7 | a,w | p |

## L10 — Expert (100)

| # | Id | Title | I | O |
|---|---|---|---|---|
| 001 | `L10-001` | Parameterized adder (WIDTH) | a,b | s |
| 002 | `L10-002` | RV32I ALU slice (ADD/AND/OR/XOR/SLT) | op,a,b [31:0] | y |
| 003 | `L10-003` | Simple direct-mapped cache tag check | clk,rst, we, addr, wdata | hit, rdata |
| 004 | `L10-004` | Scoreboard 4-entry busy bits | clk,rst, set, clr, idx | busy_vec |
| 005 | `L10-005` | SoC stub: CPU acc + UART MMIO + GPIO | clk,rst | gpio, uart_char, uart_stb |
| 006 | `L10-006` | Param pipeline XOR W=4 | a,b | y |
| 007 | `L10-007` | Param pipeline XOR W=5 | a,b | y |
| 008 | `L10-008` | Param pipeline XOR W=6 | a,b | y |
| 009 | `L10-009` | Param pipeline XOR W=7 | a,b | y |
| 010 | `L10-010` | Param pipeline XOR W=8 | a,b | y |
| 011 | `L10-011` | Param pipeline XOR W=9 | a,b | y |
| 012 | `L10-012` | Param pipeline XOR W=10 | a,b | y |
| 013 | `L10-013` | Param pipeline XOR W=11 | a,b | y |
| 014 | `L10-014` | Param pipeline XOR W=12 | a,b | y |
| 015 | `L10-015` | Param pipeline XOR W=13 | a,b | y |
| 016 | `L10-016` | Param pipeline XOR W=14 | a,b | y |
| 017 | `L10-017` | Param pipeline XOR W=15 | a,b | y |
| 018 | `L10-018` | Param pipeline XOR W=4 | a,b | y |
| 019 | `L10-019` | Param pipeline XOR W=5 | a,b | y |
| 020 | `L10-020` | Param pipeline XOR W=6 | a,b | y |
| 021 | `L10-021` | Param pipeline XOR W=7 | a,b | y |
| 022 | `L10-022` | Param pipeline XOR W=8 | a,b | y |
| 023 | `L10-023` | Param pipeline XOR W=9 | a,b | y |
| 024 | `L10-024` | Param pipeline XOR W=10 | a,b | y |
| 025 | `L10-025` | Param pipeline XOR W=11 | a,b | y |
| 026 | `L10-026` | Param pipeline XOR W=12 | a,b | y |
| 027 | `L10-027` | Param pipeline XOR W=13 | a,b | y |
| 028 | `L10-028` | Param pipeline XOR W=14 | a,b | y |
| 029 | `L10-029` | Param pipeline XOR W=15 | a,b | y |
| 030 | `L10-030` | Param pipeline XOR W=4 | a,b | y |
| 031 | `L10-031` | Param pipeline XOR W=5 | a,b | y |
| 032 | `L10-032` | Param pipeline XOR W=6 | a,b | y |
| 033 | `L10-033` | Param pipeline XOR W=7 | a,b | y |
| 034 | `L10-034` | Param pipeline XOR W=8 | a,b | y |
| 035 | `L10-035` | Param pipeline XOR W=9 | a,b | y |
| 036 | `L10-036` | Param pipeline XOR W=10 | a,b | y |
| 037 | `L10-037` | Param pipeline XOR W=11 | a,b | y |
| 038 | `L10-038` | Param pipeline XOR W=12 | a,b | y |
| 039 | `L10-039` | Param pipeline XOR W=13 | a,b | y |
| 040 | `L10-040` | Param pipeline XOR W=14 | a,b | y |
| 041 | `L10-041` | Param pipeline XOR W=15 | a,b | y |
| 042 | `L10-042` | Param pipeline XOR W=4 | a,b | y |
| 043 | `L10-043` | Param pipeline XOR W=5 | a,b | y |
| 044 | `L10-044` | Param pipeline XOR W=6 | a,b | y |
| 045 | `L10-045` | Param pipeline XOR W=7 | a,b | y |
| 046 | `L10-046` | Param pipeline XOR W=8 | a,b | y |
| 047 | `L10-047` | Param pipeline XOR W=9 | a,b | y |
| 048 | `L10-048` | Param pipeline XOR W=10 | a,b | y |
| 049 | `L10-049` | Param pipeline XOR W=11 | a,b | y |
| 050 | `L10-050` | Param pipeline XOR W=12 | a,b | y |
| 051 | `L10-051` | Param pipeline XOR W=13 | a,b | y |
| 052 | `L10-052` | Param pipeline XOR W=14 | a,b | y |
| 053 | `L10-053` | Param pipeline XOR W=15 | a,b | y |
| 054 | `L10-054` | Param pipeline XOR W=4 | a,b | y |
| 055 | `L10-055` | Param pipeline XOR W=5 | a,b | y |
| 056 | `L10-056` | Param pipeline XOR W=6 | a,b | y |
| 057 | `L10-057` | Param pipeline XOR W=7 | a,b | y |
| 058 | `L10-058` | Param pipeline XOR W=8 | a,b | y |
| 059 | `L10-059` | Param pipeline XOR W=9 | a,b | y |
| 060 | `L10-060` | Param pipeline XOR W=10 | a,b | y |
| 061 | `L10-061` | Param pipeline XOR W=11 | a,b | y |
| 062 | `L10-062` | Param pipeline XOR W=12 | a,b | y |
| 063 | `L10-063` | Param pipeline XOR W=13 | a,b | y |
| 064 | `L10-064` | Param pipeline XOR W=14 | a,b | y |
| 065 | `L10-065` | Param pipeline XOR W=15 | a,b | y |
| 066 | `L10-066` | Param pipeline XOR W=4 | a,b | y |
| 067 | `L10-067` | Param pipeline XOR W=5 | a,b | y |
| 068 | `L10-068` | Param pipeline XOR W=6 | a,b | y |
| 069 | `L10-069` | Param pipeline XOR W=7 | a,b | y |
| 070 | `L10-070` | Param pipeline XOR W=8 | a,b | y |
| 071 | `L10-071` | Param pipeline XOR W=9 | a,b | y |
| 072 | `L10-072` | Param pipeline XOR W=10 | a,b | y |
| 073 | `L10-073` | Param pipeline XOR W=11 | a,b | y |
| 074 | `L10-074` | Param pipeline XOR W=12 | a,b | y |
| 075 | `L10-075` | Param pipeline XOR W=13 | a,b | y |
| 076 | `L10-076` | Param pipeline XOR W=14 | a,b | y |
| 077 | `L10-077` | Param pipeline XOR W=15 | a,b | y |
| 078 | `L10-078` | Param pipeline XOR W=4 | a,b | y |
| 079 | `L10-079` | Param pipeline XOR W=5 | a,b | y |
| 080 | `L10-080` | Param pipeline XOR W=6 | a,b | y |
| 081 | `L10-081` | Param pipeline XOR W=7 | a,b | y |
| 082 | `L10-082` | Param pipeline XOR W=8 | a,b | y |
| 083 | `L10-083` | Param pipeline XOR W=9 | a,b | y |
| 084 | `L10-084` | Param pipeline XOR W=10 | a,b | y |
| 085 | `L10-085` | Param pipeline XOR W=11 | a,b | y |
| 086 | `L10-086` | Param pipeline XOR W=12 | a,b | y |
| 087 | `L10-087` | Param pipeline XOR W=13 | a,b | y |
| 088 | `L10-088` | Param pipeline XOR W=14 | a,b | y |
| 089 | `L10-089` | Param pipeline XOR W=15 | a,b | y |
| 090 | `L10-090` | Param pipeline XOR W=4 | a,b | y |
| 091 | `L10-091` | Param pipeline XOR W=5 | a,b | y |
| 092 | `L10-092` | Param pipeline XOR W=6 | a,b | y |
| 093 | `L10-093` | Param pipeline XOR W=7 | a,b | y |
| 094 | `L10-094` | Param pipeline XOR W=8 | a,b | y |
| 095 | `L10-095` | Param pipeline XOR W=9 | a,b | y |
| 096 | `L10-096` | Param pipeline XOR W=10 | a,b | y |
| 097 | `L10-097` | Param pipeline XOR W=11 | a,b | y |
| 098 | `L10-098` | Param pipeline XOR W=12 | a,b | y |
| 099 | `L10-099` | Param pipeline XOR W=13 | a,b | y |
| 100 | `L10-100` | Param pipeline XOR W=14 | a,b | y |

