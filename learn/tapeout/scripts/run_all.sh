#!/usr/bin/env bash
# Run every tape-out project TB on icarus or verilator.
# Usage: ./scripts/run_all.sh [icarus|verilator]
set -euo pipefail
tool=${1:-icarus}
root=$(cd "$(dirname "$0")/.." && pwd)
fail=0
ok=0
for d in "$root"/projects/P[0-9][0-9][0-9]; do
  id=$(basename "$d")
  if "$root/scripts/run_project.sh" "$id" "$tool"; then
    ok=$((ok + 1))
  else
    echo "FAIL $id ($tool)" >&2
    fail=$((fail + 1))
  fi
done
echo "passed=$ok failed=$fail tool=$tool"
exit "$fail"
