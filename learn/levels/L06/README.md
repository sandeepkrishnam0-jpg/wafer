# Level 06 — UART, SPI, PWM, GPIO, CRC

**Answers:** [ANSWERS.md](ANSWERS.md) (why this RTL, clock, when it fails).

**I/O law:** Time-serial pins reconstruct bytes. Busy/valid handshakes.

**Tools:** Icarus (`./scripts/run_icarus.sh rtl/ex001.v`), Verilator, Wafer lab `uart` when the header says so.

## How to write these

1. List ports. Mark each as input (stimulus) or output (result).
2. Decide combo (`assign` / `always @(*)`) vs sequential (`always @(posedge clk)`).
3. Write the Boolean or the flop update. That *is* the I/O relation.
4. Reset sequential logic. X on `q` at time 0 is not a bug in Icarus — it is uninitialized.

## Catalog (100 examples)

| # | Module | Title | Inputs | Outputs |
|---|---|---|---|---|
| 001 | `l06_ex001` | UART TX 8N1 (lab baud=1 clock/bit) | clk,rst,start,data | tx,busy |
| 002 | `l06_ex002` | SPI master 8-bit (mode 0) | clk,rst, go, dout | sclk, mosi, done, din_reg |
| 003 | `l06_ex003` | PWM GPIO pin | clk,rst,duty[3:0] | pin |
| 004 | `l06_ex004` | CRC-8 (poly 0x07) byte | clk,rst, valid, data | crc |
| 005 | `l06_ex005` | GPIO output register (MMIO) | clk,rst, we, wdata | gpio_out |
| 006 | `l06_ex006` | Baud tick DIV=2 | clk,rst | tick |
| 007 | `l06_ex007` | Baud tick DIV=3 | clk,rst | tick |
| 008 | `l06_ex008` | Baud tick DIV=4 | clk,rst | tick |
| 009 | `l06_ex009` | Baud tick DIV=5 | clk,rst | tick |
| 010 | `l06_ex010` | Baud tick DIV=6 | clk,rst | tick |
| 011 | `l06_ex011` | Baud tick DIV=7 | clk,rst | tick |
| 012 | `l06_ex012` | Baud tick DIV=8 | clk,rst | tick |
| 013 | `l06_ex013` | Baud tick DIV=9 | clk,rst | tick |
| 014 | `l06_ex014` | Baud tick DIV=2 | clk,rst | tick |
| 015 | `l06_ex015` | Baud tick DIV=3 | clk,rst | tick |
| 016 | `l06_ex016` | Baud tick DIV=4 | clk,rst | tick |
| 017 | `l06_ex017` | Baud tick DIV=5 | clk,rst | tick |
| 018 | `l06_ex018` | Baud tick DIV=6 | clk,rst | tick |
| 019 | `l06_ex019` | Baud tick DIV=7 | clk,rst | tick |
| 020 | `l06_ex020` | Baud tick DIV=8 | clk,rst | tick |
| 021 | `l06_ex021` | Baud tick DIV=9 | clk,rst | tick |
| 022 | `l06_ex022` | Baud tick DIV=2 | clk,rst | tick |
| 023 | `l06_ex023` | Baud tick DIV=3 | clk,rst | tick |
| 024 | `l06_ex024` | Baud tick DIV=4 | clk,rst | tick |
| 025 | `l06_ex025` | Baud tick DIV=5 | clk,rst | tick |
| 026 | `l06_ex026` | Baud tick DIV=6 | clk,rst | tick |
| 027 | `l06_ex027` | Baud tick DIV=7 | clk,rst | tick |
| 028 | `l06_ex028` | Baud tick DIV=8 | clk,rst | tick |
| 029 | `l06_ex029` | Baud tick DIV=9 | clk,rst | tick |
| 030 | `l06_ex030` | Baud tick DIV=2 | clk,rst | tick |
| 031 | `l06_ex031` | Baud tick DIV=3 | clk,rst | tick |
| 032 | `l06_ex032` | Baud tick DIV=4 | clk,rst | tick |
| 033 | `l06_ex033` | Baud tick DIV=5 | clk,rst | tick |
| 034 | `l06_ex034` | Baud tick DIV=6 | clk,rst | tick |
| 035 | `l06_ex035` | Baud tick DIV=7 | clk,rst | tick |
| 036 | `l06_ex036` | Baud tick DIV=8 | clk,rst | tick |
| 037 | `l06_ex037` | Baud tick DIV=9 | clk,rst | tick |
| 038 | `l06_ex038` | Baud tick DIV=2 | clk,rst | tick |
| 039 | `l06_ex039` | Baud tick DIV=3 | clk,rst | tick |
| 040 | `l06_ex040` | Baud tick DIV=4 | clk,rst | tick |
| 041 | `l06_ex041` | Baud tick DIV=5 | clk,rst | tick |
| 042 | `l06_ex042` | Baud tick DIV=6 | clk,rst | tick |
| 043 | `l06_ex043` | Baud tick DIV=7 | clk,rst | tick |
| 044 | `l06_ex044` | Baud tick DIV=8 | clk,rst | tick |
| 045 | `l06_ex045` | Baud tick DIV=9 | clk,rst | tick |
| 046 | `l06_ex046` | Baud tick DIV=2 | clk,rst | tick |
| 047 | `l06_ex047` | Baud tick DIV=3 | clk,rst | tick |
| 048 | `l06_ex048` | Baud tick DIV=4 | clk,rst | tick |
| 049 | `l06_ex049` | Baud tick DIV=5 | clk,rst | tick |
| 050 | `l06_ex050` | Baud tick DIV=6 | clk,rst | tick |
| 051 | `l06_ex051` | Baud tick DIV=7 | clk,rst | tick |
| 052 | `l06_ex052` | Baud tick DIV=8 | clk,rst | tick |
| 053 | `l06_ex053` | Baud tick DIV=9 | clk,rst | tick |
| 054 | `l06_ex054` | Baud tick DIV=2 | clk,rst | tick |
| 055 | `l06_ex055` | Baud tick DIV=3 | clk,rst | tick |
| 056 | `l06_ex056` | Baud tick DIV=4 | clk,rst | tick |
| 057 | `l06_ex057` | Baud tick DIV=5 | clk,rst | tick |
| 058 | `l06_ex058` | Baud tick DIV=6 | clk,rst | tick |
| 059 | `l06_ex059` | Baud tick DIV=7 | clk,rst | tick |
| 060 | `l06_ex060` | Baud tick DIV=8 | clk,rst | tick |
| 061 | `l06_ex061` | Baud tick DIV=9 | clk,rst | tick |
| 062 | `l06_ex062` | Baud tick DIV=2 | clk,rst | tick |
| 063 | `l06_ex063` | Baud tick DIV=3 | clk,rst | tick |
| 064 | `l06_ex064` | Baud tick DIV=4 | clk,rst | tick |
| 065 | `l06_ex065` | Baud tick DIV=5 | clk,rst | tick |
| 066 | `l06_ex066` | Baud tick DIV=6 | clk,rst | tick |
| 067 | `l06_ex067` | Baud tick DIV=7 | clk,rst | tick |
| 068 | `l06_ex068` | Baud tick DIV=8 | clk,rst | tick |
| 069 | `l06_ex069` | Baud tick DIV=9 | clk,rst | tick |
| 070 | `l06_ex070` | Baud tick DIV=2 | clk,rst | tick |
| 071 | `l06_ex071` | Baud tick DIV=3 | clk,rst | tick |
| 072 | `l06_ex072` | Baud tick DIV=4 | clk,rst | tick |
| 073 | `l06_ex073` | Baud tick DIV=5 | clk,rst | tick |
| 074 | `l06_ex074` | Baud tick DIV=6 | clk,rst | tick |
| 075 | `l06_ex075` | Baud tick DIV=7 | clk,rst | tick |
| 076 | `l06_ex076` | Baud tick DIV=8 | clk,rst | tick |
| 077 | `l06_ex077` | Baud tick DIV=9 | clk,rst | tick |
| 078 | `l06_ex078` | Baud tick DIV=2 | clk,rst | tick |
| 079 | `l06_ex079` | Baud tick DIV=3 | clk,rst | tick |
| 080 | `l06_ex080` | Baud tick DIV=4 | clk,rst | tick |
| 081 | `l06_ex081` | Baud tick DIV=5 | clk,rst | tick |
| 082 | `l06_ex082` | Baud tick DIV=6 | clk,rst | tick |
| 083 | `l06_ex083` | Baud tick DIV=7 | clk,rst | tick |
| 084 | `l06_ex084` | Baud tick DIV=8 | clk,rst | tick |
| 085 | `l06_ex085` | Baud tick DIV=9 | clk,rst | tick |
| 086 | `l06_ex086` | Baud tick DIV=2 | clk,rst | tick |
| 087 | `l06_ex087` | Baud tick DIV=3 | clk,rst | tick |
| 088 | `l06_ex088` | Baud tick DIV=4 | clk,rst | tick |
| 089 | `l06_ex089` | Baud tick DIV=5 | clk,rst | tick |
| 090 | `l06_ex090` | Baud tick DIV=6 | clk,rst | tick |
| 091 | `l06_ex091` | Baud tick DIV=7 | clk,rst | tick |
| 092 | `l06_ex092` | Baud tick DIV=8 | clk,rst | tick |
| 093 | `l06_ex093` | Baud tick DIV=9 | clk,rst | tick |
| 094 | `l06_ex094` | Baud tick DIV=2 | clk,rst | tick |
| 095 | `l06_ex095` | Baud tick DIV=3 | clk,rst | tick |
| 096 | `l06_ex096` | Baud tick DIV=4 | clk,rst | tick |
| 097 | `l06_ex097` | Baud tick DIV=5 | clk,rst | tick |
| 098 | `l06_ex098` | Baud tick DIV=6 | clk,rst | tick |
| 099 | `l06_ex099` | Baud tick DIV=7 | clk,rst | tick |
| 100 | `l06_ex100` | Baud tick DIV=8 | clk,rst | tick |

See [how to run](../../tools/how-to-run.md).
