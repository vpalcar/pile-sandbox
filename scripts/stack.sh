#!/usr/bin/env bash
# Builds a stack of N PRs with pile: each adds a module of growing size.
#   PILE="node ../pile/packages/cli/dist/bin/pile.js" bash scripts/stack.sh <prefix> <n> [submit flags...]
# e.g. bash scripts/stack.sh st 3 --draft
set -euo pipefail
PILE=${PILE:-pile}
prefix=$1; n=$2; shift 2
git checkout -q main && git pull -q --ff-only
for i in $(seq 1 "$n"); do
  f="src/${prefix}_$i.js"
  { echo "// ${prefix} step $i"; for j in $(seq 1 $((i * 15))); do echo "export const ${prefix}_${i}_$j = (x) => x * $j + $i;"; done; } > "$f"
  $PILE create "$prefix/step-$i" -a -m "${prefix}: step $i of $n" >/dev/null
done
$PILE submit --stack "$@"
