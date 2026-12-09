#!/usr/bin/env bash
# Runs each command of the list in the author's base checkout and in the reviewer's head worktree, and compares the outputs.
W=the task worktree
B=$W/.runs/author/base
H=$W/.runs/review-whole/head
O=$W/.runs/review-whole/compare
mkdir -p "$O"
i=0
while IFS= read -r line; do
  [ -z "$line" ] && continue
  i=$((i + 1))
  s=$(date +%s)
  (cd "$B" && eval "node balance/cli.mjs $line" > "$O/$i-base.txt" 2> "$O/$i-base.err")
  eb=$?
  m=$(date +%s)
  (cd "$H" && eval "node balance/cli.mjs $line" > "$O/$i-new.txt" 2> "$O/$i-new.err")
  en=$?
  e=$(date +%s)
  if cmp -s "$O/$i-base.txt" "$O/$i-new.txt"; then r=same; else r=DIFF; fi
  echo "$i [$r base=$eb $((m - s))s new=$en $((e - m))s] $line"
done < "$1"
