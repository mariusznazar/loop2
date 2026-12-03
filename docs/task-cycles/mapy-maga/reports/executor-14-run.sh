#!/usr/bin/env bash
# Runs one measurement of the balance instrument on the built dist/ and records its command,
# its start and end, and its exit code. A run is stopped after 30 minutes.
# usage: run.sh <name> <args of balance/cli.mjs progression...>
cd the task's worktree || exit 1
name=$1
shift
dir=.runs/executor-14/out
mkdir -p "$dir"
echo "command: node balance/cli.mjs progression $* --out $dir/$name.md" >"$dir/$name.meta"
echo "head: $(git rev-parse HEAD)" >>"$dir/$name.meta"
echo "start: $(date +%FT%T)" >>"$dir/$name.meta"
start=$(date +%s)
timeout 1800 node balance/cli.mjs progression "$@" --out "$dir/$name.md" >"$dir/$name.log" 2>&1
code=$?
echo "exit: $code" >>"$dir/$name.meta"
echo "seconds: $(($(date +%s) - start))" >>"$dir/$name.meta"
echo "end: $(date +%FT%T)" >>"$dir/$name.meta"
