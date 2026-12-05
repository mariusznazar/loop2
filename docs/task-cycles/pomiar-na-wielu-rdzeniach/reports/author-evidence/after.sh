#!/usr/bin/env bash
# Runs the measurements after the change, one after another, each timed by timed.sh, and notes the
# free memory before each run in results/after-memory.txt.
set -u
author=./.runs/author
work=.
free() {
  powershell -NoProfile -Command "[math]::Round((Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory/1MB,2)"
}
echo "progression-full free_gb=$(free) at $(date +%H:%M:%S)" >>"$author/results/after-memory.txt"
bash "$author/timed.sh" "$work" after-progression-full progression
echo "checkmap-example free_gb=$(free) at $(date +%H:%M:%S)" >>"$author/results/after-memory.txt"
bash "$author/timed.sh" "$work" after-checkmap-example check-map --overlay balance/overlays/example.json
echo "thing-ravine free_gb=$(free) at $(date +%H:%M:%S)" >>"$author/results/after-memory.txt"
bash "$author/timed.sh" "$work" after-thing-ravine progression --maps forestRavine --thing-program ravineClub
