#!/bin/bash
cd .runs/review-19/wt
cp "$3" ../backup.tmp
sed -i "$2" "$3"
if cmp -s "$3" ../backup.tmp; then echo "$1: SED CHANGED NOTHING"; exit; fi
npm test -- tests/view/judging-cache-gear.test.mjs > ../mut-$1.txt 2>&1
echo "$1: exit $? ; $(grep -E '^ℹ (pass|fail)' ../mut-$1.txt | tr '\n' ' ')"; grep -E "^✖" ../mut-$1.txt | head -3
cp ../backup.tmp "$3"
