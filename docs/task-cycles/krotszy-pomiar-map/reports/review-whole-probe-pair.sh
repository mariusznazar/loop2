# Two real measurements at once over one empty directory of saved results, several times.
cd .
R=.runs/review-whole
one(){ node balance/cli.mjs progression --maps forest,forestDeep --programs forestBest,emptyProgram,forestLoopWithStock --seeds 1-60 --jobs 1 --saved $R/pair$1 --out $R/pair-$1-$2.txt > $R/pair-$1-$2.log 2>&1; echo "round $1 side $2 exit $?"; }
for i in 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15; do one $i a & one $i b & wait; done
grep -h "EPERM\|EBUSY\|EACCES" $R/pair-*.log | sort | uniq -c | head
