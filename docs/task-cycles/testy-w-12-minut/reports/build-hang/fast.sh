#!/bin/bash
# usage: fast.sh <out> <seconds> <build.mjs>; 6 workers repeat `node scripts/build.mjs` on game code that imports the
# drawings page, with a compiler that only puts ready output in place. One that takes over 20 s is hung.
out=$1; end=$((SECONDS + $2)); mkdir -p $out
w() { d=$out/t$1; mkdir -p $d; cp -r /src/src /src/scripts /src/assets /src/package.json $d/; cp $3 $d/scripts/build.mjs
 mkdir $d/node_modules; ln -s /deps/node_modules/* $d/node_modules/; rm $d/node_modules/typescript-compiler
 mkdir -p $d/node_modules/typescript-compiler/bin; cat > $d/node_modules/typescript-compiler/bin/tsc <<J
const fs = require("fs"); if (process.argv.includes("tsconfig.browser.json")) fs.cpSync("/ready/browser", "dist/browser", { recursive: true });
J
 cd $d; n=0
 while ((SECONDS<end)); do node scripts/build.mjs >$out/l$1 2>&1 </dev/null & p=$!; f=$SECONDS
  while kill -0 $p 2>/dev/null; do sleep 0.05; if ((SECONDS-f>20)); then echo "HUNG w$1 after $n" >>$out/hung.txt; gdb -p $p -batch -ex "thread apply all bt 30" >$out/stack.$1.$n 2>&1; kill -9 $p; break; fi; done
  wait $p 2>/dev/null; c=$?; [ $c = 1 ] || echo "exit $c" >>$out/codes; grep -q "must not be in the game" $out/l$1 || head -5 $out/l$1 >>$out/odd
  n=$((n+1)); echo $n>$out/c$1; done; }
for i in 1 2 3 4 5 6; do w $i $2 $3 & done; wait
echo "builds $(($(cat $out/c* | paste -sd+))) hung $(cat $out/hung.txt 2>/dev/null | wc -l)" >$out/total
