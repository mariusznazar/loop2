#!/usr/bin/env bash
# Runs each command of the list in the base checkout and in the worktree, and compares the outputs.
W=the task worktree
B=$W/.runs/author/base
O=$W/.runs/author/compare
mkdir -p "$O"
i=0
while IFS= read -r line; do
  [ -z "$line" ] && continue
  i=$((i + 1))
  (cd "$B" && eval "node balance/cli.mjs $line" > "$O/$i-base.txt" 2> "$O/$i-base.err")
  eb=$?
  (cd "$W" && eval "node balance/cli.mjs $line" > "$O/$i-new.txt" 2> "$O/$i-new.err")
  en=$?
  if cmp -s "$O/$i-base.txt" "$O/$i-new.txt"; then r=same; else r=DIFF; fi
  echo "$i [$r base=$eb new=$en] $line"
done < "$1"
