cd .runs/review-whole/new
S=src/browser/sim/carried-save.ts; cp $S ../keep.ts
t() { echo "## $1"; node --test --test-reporter=tap tests/sim/carried-version-groups.test.mjs > ../out.txt; echo "exit $?"; grep -E "^(not )?ok|a use of the version" ../out.txt; cp ../keep.ts $S; }
t unbroken
sed -i 's/version < MAGE_PASSES_OVER_FROM/version < ANNOUNCED_MOVES_FROM - 7/' $S; cmp -s $S ../keep.ts && echo NOT-BROKEN; t "D arithmetic"
sed -i 's/if (version < FIRST_CARRIED_VERSION)/if (Number(ownField(saved, "version")) < 40) void 0;\n  if (version < FIRST_CARRIED_VERSION)/' $S; cmp -s $S ../keep.ts && echo NOT-BROKEN; t "E read again"
