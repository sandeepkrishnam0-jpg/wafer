# 3. Verilator

Verilator ([veripool.org](https://veripool.org/guide/latest/verilating.html)) **translates synthesizable Verilog/SystemVerilog into C++**, then you compile and run that model. It is not an event-driven simulator like Icarus. It is closer to **what synthesis will do**: one eval per clock edge, combo settles inside the cycle.

Hello world from the [official C++ example](https://veripool.org/guide/latest/example_cc.html):

```bash
verilator --binary -j 0 -Wall our.v
obj_dir/Vour
```

`--binary` ≈ `--main --exe --build --timing`.

## 3.1 Install

```bash
sudo apt-get install -y verilator
# or build from https://github.com/verilator/verilator
verilator --version
```

## 3.2 Three ways to run

| Mode | Command | You write |
|---|---|---|
| Binary (easiest) | `verilator --binary -j 0 -Wall --top-module tb dut.v` | SV/Verilog TB with `$display` |
| C++ harness | `verilator --cc --exe --build -j 0 -Wall sim_main.cpp dut.v` | C++ `eval()` loop |
| Lint only | `verilator --lint-only -Wall dut.v` | nothing; CI quality gate |

## 3.3 C++ harness (classic)

```cpp
#include "Vcounter.h"
#include "verilated.h"

int main(int argc, char** argv) {
  Verilated::commandArgs(argc, argv);
  Vcounter* dut = new Vcounter;
  dut->clk = 0;
  dut->rst = 1;
  for (int c = 0; c < 20; c++) {
    dut->clk = 0; dut->eval();
    dut->clk = 1; dut->eval();   // posedge
    if (c == 2) dut->rst = 0;
  }
  delete dut;
  return 0;
}
```

**I/O relation:** you own the clock in C++. `eval()` after `clk=1` is the posedge. Outputs (`dut->q`) are C++ fields **after** eval. This is why Verilator is fast: no `#delay` queue.

## 3.4 Flags you will actually use

| Flag | Why |
|---|---|
| `-Wall` | Lint like a synthesis checker |
| `--trace` / `--trace-fst` | Waves (GTKWave still works) |
| `--timing` | Allow `#` and `@(posedge)` in TB (needs C++20 coroutines on some builds) |
| `--assert` | Fire SV assertions |
| `-O3` | Faster model |
| `--top-module name` | Pick `tb` when DUT+TB share a file |

## 3.5 What Verilator will hate

- `#10 clk = ~clk` without `--timing`
- unsynthesizable test-only constructs in the DUT
- `initial` ROM load is OK; `forever` + delay as a clock gen in DUT is not
- X/Z are limited compared to Icarus

If Icarus passes and Verilator lints, your RTL is closer to **FPGA/ASIC**.

## 3.6 SoC / CPU / TPU use

Open cores (PicoRV32, Wally, tiny-tpu) almost always CI with Verilator because a million cycles of a RISC-V core is too slow in Icarus. Pattern:

```bash
verilator --cc --exe --build -j 0 -Wall --top-module soc \
  -CFLAGS "-O3" sim_main.cpp rtl/*.sv
./obj_dir/Vsoc +trace
```

Drive `clk`, write a boot ROM, wait for UART `$display` of `HELLO` — same story as Wafer’s PicoSoC lab, just longer programs.
