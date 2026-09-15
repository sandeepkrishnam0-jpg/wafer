# 8. How to run any example

Every `levels/Lxx/rtl/exNNN.v` is self-contained. A compact testbench is wrapped in `` `ifdef SIM ``. The header has `WHY` / `CLK` / `FAIL` / `DEBUG`; the prose answer key is `levels/Lxx/ANSWERS.md` and [clock-and-failure.md](clock-and-failure.md).


## Icarus

```bash
cd learn
iverilog -g2005 -Wall -DSIM -o /tmp/sim.vvp levels/L01/rtl/ex001.v
vvp /tmp/sim.vvp
```

Or the helper:

```bash
./scripts/run_icarus.sh levels/L03/rtl/ex001.v
```

## Verilator

```bash
verilator --binary -j 0 -Wall -DSIM --top-module tb \
  levels/L03/rtl/ex001.v
./obj_dir/Vtb
```

```bash
./scripts/run_verilator.sh levels/L03/rtl/ex001.v
```

Lint without running:

```bash
verilator --lint-only -Wall levels/L02/rtl/ex010.v
```

## Wafer

1. `npm run dev` at the repo root.
2. Open the closest lab (see the file header `WAFER:` line).
3. Paste the module **without** the `` `ifdef SIM `` block.
4. Elaborate → Step / Run.

## Make (optional)

```bash
cd learn
make L=01 N=001 icarus
make L=01 N=001 verilator
```
