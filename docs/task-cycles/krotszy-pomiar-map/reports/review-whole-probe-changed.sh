# Records of the reviewed tree offered to a copy with changed data or code; quick with them, quick without, full.
cd .runs/review-whole/copy
S=../s
P="--maps forestDeep3,wasteland --seeds 1-60 --jobs 4 --thing-program forestBest"
run(){ node balance/cli.mjs progression $P "$@" 2>&1 | grep -E "saved|rror"; }
three(){ echo "== $1"; cp -r $S ../s-$1; run --saved ../s-$1 --out ../$1.txt; run --out ../$1-nos.txt; run --full --out ../$1-full.txt
 cmp ../$1.txt ../$1-nos.txt && echo "records = none"; echo "best rows missing in full: $(diff ../$1.txt ../$1-full.txt | grep -c '^<')"; cmp -s ../$1.txt ../base.txt && echo "same as unchanged tree" || echo "differs from unchanged tree"; }
three unchanged
python - <<'P'
import re
p="dist/browser/sim/data/maps.js"; s=open(p,encoding="utf-8",newline="").read()
i=s.index("    forest: {"); j=s.index("ambientTemperature:",i); k=s.index(",",j)
print(s[j:k]); s=s[:j]+"ambientTemperature: 6"+s[k:]
open(p,"w",encoding="utf-8",newline="").write(s)
P
three map
cp ../../../dist/browser/sim/data/maps.js dist/browser/sim/data/maps.js
printf '\nforestBest.tripPlan.take.push({ item: "stick", count: 1 });\n' >> tests/sim/reference-programs.mjs
three program
cp ../../../tests/sim/reference-programs.mjs tests/sim/reference-programs.mjs
echo "// c" >> dist/browser/sim/body.js
three code
