#!/usr/bin/env bash
# ./scripts/run_project.sh P001 icarus|verilator|lint|wafer
set -euo pipefail
id=${1:?project id e.g. P001}
tool=${2:-icarus}
root=$(cd "$(dirname "$0")/.." && pwd)
dir="$root/projects/$id"
rtl="$dir/rtl.v"
tb="$dir/tb.v"
[[ -f $rtl && -f $tb ]] || { echo "missing $dir"; exit 1; }

case $tool in
  icarus)
    command -v iverilog >/dev/null || { echo "install iverilog — learn/tools/icarus.md"; exit 1; }
    out=$(mktemp /tmp/tt-iv-XXXXXX.vvp)
    iverilog -g2012 -Wall -DSIM -o "$out" "$rtl" "$tb"
    vvp "$out"
    rm -f "$out"
    ;;
  verilator)
    command -v verilator >/dev/null || { echo "install verilator — learn/tools/verilator.md"; exit 1; }
    verilator --binary -j 0 -Wall --timing -DSIM --top-module tb \
      -Wno-DECLFILENAME -Wno-UNUSED --Mdir "/tmp/tt-vl-$id" "$rtl" "$tb"
    "/tmp/tt-vl-$id/Vtb"
    ;;
  lint)
    command -v verilator >/dev/null || { echo "install verilator — learn/tools/verilator.md"; exit 1; }
    verilator --lint-only -Wall -Wno-DECLFILENAME -Wno-UNUSED "$rtl"
    ;;
  wafer)
    echo "Wafer is the browser lab, not a CLI."
    echo "Open the lab named in $dir/README.md, paste $rtl (not tb.v),"
    echo "Elaborate → Reset → Step. See learn/tapeout/06-from-examples.md"
    ;;
  *)
    echo "tool: icarus|verilator|lint|wafer"; exit 1
    ;;
esac
