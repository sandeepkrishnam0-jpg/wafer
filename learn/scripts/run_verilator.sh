#!/usr/bin/env bash
# Run one example with Verilator --binary (timing on for #delay TBs).
set -euo pipefail
f=${1:?usage: run_verilator.sh path/to/exNNN.v}
if ! command -v verilator >/dev/null; then
  echo "verilator not installed. See learn/tools/verilator.md" >&2
  exit 1
fi
verilator --binary -j 0 -Wall --timing -DSIM --top-module tb \
  -Wno-DECLFILENAME -Wno-UNUSED --Mdir /tmp/wafer-vl-obj "$f"
/tmp/wafer-vl-obj/Vtb
