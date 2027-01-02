#!/bin/bash
# usage: hang.sh <seconds>; 4 workers repeat the build that the failed test runs (game code importing
# a module of the drawings page), each in a copy of its own, and report one that takes over 60 s.
end=$((SECONDS + $1))
worker() {
  local n=0 dir=/w$1
  cp -r /src "$dir"; ln -s /deps/node_modules "$dir/node_modules"; cd "$dir" || exit 1
  printf 'import { GAME_DRAWINGS } from "./drawings/drawings-list.js";\nexport const x = GAME_DRAWINGS;\n' > src/browser/probe.ts
  while ((SECONDS < end)); do
    rm -rf dist
    setsid /deps/node_modules/.bin/npm run build > "/out/w$1.log" 2>&1 < /dev/null &
    local pid=$! from=$SECONDS
    while kill -0 $pid 2>/dev/null; do
      sleep 0.2
      if ((SECONDS - from > 60)); then
        { echo "HUNG worker $1 after $n builds"; ps -s $pid -o pid,ppid,stat,wchan:32,etimes,time,args; } >> /out/hung.txt
        kill -QUIT -- -$pid; sleep 2; cat "/out/w$1.log" >> /out/hung.txt; kill -KILL -- -$pid; break
      fi
    done
    wait $pid 2>/dev/null
    grep -q "must not be in the game's build" "/out/w$1.log" || echo "odd end, worker $1: $(tail -3 "/out/w$1.log")" >> /out/odd.txt
    n=$((n + 1)); echo $n > "/out/count$1"
  done
}
mkdir -p /out
for w in 1 2 3 4; do worker $w & done
wait
echo "builds: $(cat /out/count* | paste -sd+ | bc 2>/dev/null || cat /out/count*)"; cat /out/hung.txt /out/odd.txt 2>/dev/null
echo ended > /out/ended
