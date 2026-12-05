#!/usr/bin/env bash
# Usage: timed.sh <checkout dir> <label> <instrument args...>
# Runs node balance/cli.mjs in the checkout; stdout to results/<label>.out, stderr to
# results/<label>.err, wall-clock seconds, exit code and free memory at start to results/<label>.time.
set -u
dir="$1"
label="$2"
shift 2
results=./.runs/review-whole/results
freegb=$(powershell -NoProfile -Command "[math]::Round((Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory/1MB,2)")
cd "$dir" || exit 2
start=$(date +%s.%N)
node balance/cli.mjs "$@" >"$results/$label.out" 2>"$results/$label.err"
code=$?
end=$(date +%s.%N)
echo "seconds=$(awk -v a="$start" -v b="$end" 'BEGIN { printf "%.1f", b - a }') exit=$code free_gb=$freegb started=$(date -d @"${start%.*}" +%H:%M:%S) args=$*" >"$results/$label.time"
