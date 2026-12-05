#!/usr/bin/env bash
# Throughput of the processor: one sweep alone, then N copies started at once; prints wall seconds.
set -u
cd ./.runs/review-whole/head || exit 2
one() { node balance/cli.mjs sweep --map forestPack --program forestBest --seeds 1-4000 >/dev/null 2>&1; }
for n in 1 8 14 19; do
  s=$(date +%s.%N)
  for i in $(seq 1 $n); do one & done
  wait
  e=$(date +%s.%N)
  echo "copies=$n seconds=$(awk -v a="$s" -v b="$e" 'BEGIN { printf "%.1f", b - a }')"
done
