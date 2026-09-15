#!/usr/bin/env bash
# Run one example with Icarus Verilog.
set -euo pipefail
f=${1:?usage: run_icarus.sh path/to/exNNN.v}
if ! command -v iverilog >/dev/null; then
  echo "iverilog not installed. See learn/tools/icarus.md" >&2
  exit 1
fi
out=$(mktemp /tmp/wafer-iv-XXXXXX.vvp)
iverilog -g2012 -Wall -DSIM -o "$out" "$f"
vvp "$out"
rm -f "$out"
