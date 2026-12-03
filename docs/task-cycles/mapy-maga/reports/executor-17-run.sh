#!/usr/bin/env bash
# Runs one measurement of the balance instrument on the built dist/ and records its command,
# its head, start, end, seconds and exit code. A run is stopped after 30 minutes.
# usage: run.sh <name> <args of balance/cli.mjs progression...>
cd the task's worktree || exit 1
name=$1
shift
dir=.runs/executor-17/out
mkdir -p "$dir"
start=$(date +%s)
{
  echo "command: node balance/cli.mjs progression $* --out $dir/$name.md"
  echo "head: $(git rev-parse HEAD)"
  echo "start: $(date +%FT%T)"
} >"$dir/$name.meta"
timeout 1800 node balance/cli.mjs progression "$@" --out "$dir/$name.md" >"$dir/$name.log" 2>&1
code=$?
{
  echo "exit: $code"
  echo "seconds: $(($(date +%s) - start))"
  echo "end: $(date +%FT%T)"
} >>"$dir/$name.meta"
: >"$dir/$name.done"
