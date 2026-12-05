#!/usr/bin/env bash
# The two full-size comparisons of the correction: the fork point against the finished code,
# all 500 seeds (the default of progression). Three single-thread runs side by side, then the
# run of the wall comparison on the default threads alone.
set -u
root=./.runs/correction-1
results="$root/results"

timed() {
  dir="$1"
  label="$2"
  shift 2
  free=$(powershell -NoProfile -Command "[math]::Round((Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory/1MB,2)" | tr -d '\r')
  start=$(date +%s)
  (cd "$root/$dir" && node balance/cli.mjs "$@" >"$results/$label.out" 2>"$results/$label.err")
  code=$?
  end=$(date +%s)
  echo "seconds=$((end - start)) exit=$code started=$(date -d "@$start" +%H:%M:%S) freeGBatStart=$free checkout=$dir args=$*" >"$results/$label.time"
  echo "$label: $(cat "$results/$label.time")"
}

wall=(progression --maps forestRavine --thing-program ravineClub)

timed base base-wall "${wall[@]}" &
timed base base-full progression &
timed head head-full-jobs1 progression --jobs 1 &
wait
timed head head-wall-default "${wall[@]}"

compare() {
  cmp "$results/$1.out" "$results/$2.out"
  echo "cmp $1.out $2.out: exit $?"
}
{
  compare base-wall head-wall-default
  compare base-full head-full-jobs1
  (cd "$results" && sha256sum base-wall.out head-wall-default.out base-full.out head-full-jobs1.out && wc -c -l base-wall.out head-wall-default.out base-full.out head-full-jobs1.out)
} | tee "$results/compare.txt"
date +%H:%M:%S
