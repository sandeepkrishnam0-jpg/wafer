# OpenLane / TinyTapeout drop-in

Each `projects/Pxxx/config.json` is a LibreLane/OpenLane sketch:

- `DESIGN_NAME`: `dut`
- `CLOCK_PERIOD`: `20.0` ns (50 MHz) — TinyTapeout-friendly
- `DIE_AREA`: `0 0 160 100` µm (TT-class tile; grow it for FIFO/MAC)
- `PNR_SDC_FILE` / `SIGNOFF_SDC_FILE`: `sdc.tcl` next to `rtl.v`

Combo projects leave `CLOCK_PORT` empty and use a **virtual clock** in `sdc.tcl`. Sequential projects use `CLOCK_PORT=clk`.

This is **not** a TSMC N2 deck. Point the same JSON at SKY130 (default), IHP SG13G2, or GF180MCU. For N3/N2 you need an NDA PDK and you only swap liberty/LEF — you do not rewrite `rtl.v`.

TinyTapeout: copy `rtl.v` into a TT repo, set `top=dut`, clock `clk`, reset `rst`. Harden via the Action. See [03-open-beginner-flow.md](../03-open-beginner-flow.md).
