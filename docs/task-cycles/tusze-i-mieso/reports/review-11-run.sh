#!/usr/bin/env bash
# usage: run.sh label file...   (cwd: the worktree copy; builds once, then the files, two processes)
label=$1; shift
node scripts/build.mjs >../$label-build.log 2>&1; echo "$label build $?"
printf '%s\n' "$@" | xargs -P2 -I{} bash -c 'n=$(basename {} .test.mjs); node scripts/test-node-file.mjs {} >../'$label'-$n.log 2>&1; echo "'$label' $n exit $? $(grep -aE "(pass|fail) [0-9]" ../'$label'-$n.log | tr "\n" " ")"'
