# CMOS track — code problems

Original problems. Solutions are the `.v` files next door and the in-app **Solution** button.

| Id | Chapter | Title | I | O |
|---|---|---|---|---|
| `C01-001` | 1 | CMOS inverter (logic) | 1-bit a | 1-bit y |
| `C01-002` | 1 | Restoring buffer | 1-bit a | 1-bit y |
| `C09-001` | 9 | NAND2 | a, b | y |
| `C09-002` | 9 | NOR2 | a, b | y |
| `C09-003` | 9 | AOI21 | a, b, c | y |
| `C09-004` | 9 | OAI21 | a, b, c | y |
| `C09-005` | 9 | 2:1 mux | sel, d0, d1 | y |
| `C09-006` | 9 | Full adder | a, b, cin | sum, cout |
| `C09-007` | 9 | 4-bit ripple sum | a[3:0], b[3:0] | sum[3:0], cout |
| `C09-008` | 9 | Majority of 3 | a, b, c | y |
| `C09-009` | 9 | Even parity of 4 | d[3:0] | p |
| `C10-001` | 10 | D flip-flop | clk, d | q |
| `C10-002` | 10 | DFF, sync reset | clk, rst, d | q |
| `C10-003` | 10 | DFF, async reset | clk, rst, d | q |
| `C10-004` | 10 | Enabled flop | clk, rst, en, d | q |
| `C10-005` | 10 | Toggle flop | clk, rst, t | q |
| `C10-006` | 10 | 4-bit shift register | clk, rst, sin | q[3:0] |
| `C10-007` | 10 | 4-bit counter | clk, rst | q[3:0] |
| `C10-008` | 10 | 2-flop synchronizer | clk, rst, async_in | q |
| `C11-001` | 11 | 8-bit adder | a[7:0], b[7:0] | sum[7:0], cout |
| `C11-002` | 11 | Equality and greater | a[7:0], b[7:0] | eq, gt |
| `C11-003` | 11 | Logical left shift by 1 | a[7:0] | y[7:0] |
| `C11-004` | 11 | ALU slice | op[1:0], a[7:0], b[7:0] | y[7:0] |
| `C12-001` | 12 | 16x8 ROM | addr[3:0] | dout[7:0] |
| `C12-002` | 12 | 16x8 RAM | clk, we, addr[3:0], din[7:0] | dout[7:0] |
| `C12-003` | 12 | 4x8 register file | clk, we, wa[1:0], ra[1:0], wd[7:0] | rd[7:0] |
| `C13-001` | 13 | Multiply-accumulate | clk, rst, en, a[7:0], b[7:0] | y[15:0] |
| `C13-002` | 13 | CRC-style running xor | clk, rst, din | crc |
| `C15-001` | 15 | Scan flop | clk, rst, se, d, si | q |
| `C15-002` | 15 | Parity check | data[7:0], parity | err |
| `C15-003` | 15 | Sticky error latch | clk, rst, err_in | err |
| `C05-001` | 5 | Activity-gated datapath | clk, rst, en, a[7:0], b[7:0] | y[7:0] |

Open **Learn → CMOS 4e** in the app. Submit compares your RTL to the golden on the same vectors.

