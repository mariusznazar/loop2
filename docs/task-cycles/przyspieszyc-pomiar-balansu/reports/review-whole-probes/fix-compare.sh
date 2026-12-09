#!/usr/bin/env bash
# Runs each command of the list in the reviewer's base worktree and head worktree, and compares the outputs.
D=.runs/review-whole
O=$D/compare
mkdir -p "$O"
i=0
while IFS= read -r line; do
  [ -z "$line" ] && continue
  i=$((i + 1))
  s=$(date +%s)
  (cd "$D/base" && eval "node balance/cli.mjs $line" > "$O/$i-base.txt" 2> "$O/$i-base.err")
  eb=$?
  m=$(date +%s)
  (cd "$D/head" && eval "node balance/cli.mjs $line" > "$O/$i-new.txt" 2> "$O/$i-new.err")
  en=$?
  e=$(date +%s)
  if cmp -s "$O/$i-base.txt" "$O/$i-new.txt"; then r=same; else r="DIFF $(diff "$O/$i-base.txt" "$O/$i-new.txt" | grep -c '^[<>]') lines"; fi
  echo "$i [$r base=$eb $((m - s))s new=$en $((e - m))s] $line"
done < "$1"
