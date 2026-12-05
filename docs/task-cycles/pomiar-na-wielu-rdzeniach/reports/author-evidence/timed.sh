#!/usr/bin/env bash
# Usage: timed.sh <checkout dir> <label> <instrument args...>
# Runs the balance instrument in the checkout, writes its standard output to
# .runs/author/results/<label>.out, standard error to <label>.err, and the
# wall-clock seconds and exit code to <label>.time.
set -u
dir="$1"
label="$2"
shift 2
results=./.runs/author/results
mkdir -p "$results"
cd "$dir" || exit 2
start=$(date +%s.%N)
node balance/cli.mjs "$@" >"$results/$label.out" 2>"$results/$label.err"
code=$?
end=$(date +%s.%N)
echo "seconds=$(awk -v a="$start" -v b="$end" 'BEGIN { printf "%.1f", b - a }') exit=$code started=$(date -d @"${start%.*}" +%H:%M:%S) args=$*" >"$results/$label.time"
