#!/bin/bash
# usage: stress2.sh <old|new> <runs per worker>; 4 workers; a run over 30 s is hung; the first hung one leaves its threads
v=$1; o=/st-$v; mkdir -p $o
w() { cp -r /f1/t$1 $o/t$1; cd $o/t$1; cp /$v.mjs scripts/build.mjs; h=0
 for ((i=0;i<$2;i++)); do node --stress-concurrent-allocation scripts/build.mjs >$o/l$1 2>&1 </dev/null & p=$!; f=$SECONDS
  while kill -0 $p 2>/dev/null; do sleep 0.1; if ((SECONDS-f>30)); then h=$((h+1)); gdb -p $p -batch -ex "thread apply all bt 30" >$o/stack.$1.$i 2>&1; kill -9 $p; break; fi; done
  wait $p; c=$?; [ $c = 1 ] || echo "exit $c" >>$o/codes; done; echo "$2 runs, $h hung" >$o/r$1; }
for i in 1 2 3 4; do w $i $2 & done; wait; cat $o/r* $o/codes; echo done >$o/done
