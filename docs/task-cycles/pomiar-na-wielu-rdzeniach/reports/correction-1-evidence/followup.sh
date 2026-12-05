#!/usr/bin/env bash
# One run more of the correction: the full progression of the finished code on the default
# threads, alone, after compare.sh has ended, compared with the same base result.
set -u
root=./.runs/correction-1
results="$root/results"

waited=0
until [ -s "$results/compare.txt" ]; do
  if ((waited >= 5400)); then
    echo "compare.sh gave no result in 90 minutes"
    exit 2
  fi
  sleep 20
  waited=$((waited + 20))
done
sleep 10

label=head-full-default
free=$(powershell -NoProfile -Command "[math]::Round((Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory/1MB,2)" | tr -d '\r')
start=$(date +%s)
(cd "$root/head" && node balance/cli.mjs progression >"$results/$label.out" 2>"$results/$label.err")
code=$?
end=$(date +%s)
echo "seconds=$((end - start)) exit=$code started=$(date -d "@$start" +%H:%M:%S) freeGBatStart=$free checkout=head args=progression" >"$results/$label.time"
echo "$label: $(cat "$results/$label.time")"
{
  cmp "$results/base-full.out" "$results/$label.out"
  echo "cmp base-full.out $label.out: exit $?"
  (cd "$results" && sha256sum base-full.out "$label.out" && wc -c -l base-full.out "$label.out")
} | tee "$results/compare-default.txt"
cat "$results/compare.txt"
date +%H:%M:%S
