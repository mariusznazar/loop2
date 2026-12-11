#!/usr/bin/env bash
# Mutation probes of correction 1: each mutation is applied in the review worktree, the product is
# built, the named test file runs, and the source is restored with git checkout. Expected: each run fails.
set -u
WT=.runs/review-correction-1/wt
OUT=.runs/review-correction-1/mutations.txt
cd "$WT" || exit 2
: >"$OUT"

probe() {
  local name=$1 file=$2 expr=$3 test=$4
  sed -i "$expr" "$file"
  if git diff --quiet -- "$file"; then
    echo "$name: MUTATION NOT APPLIED" >>"$OUT"
    return
  fi
  node scripts/build.mjs >/dev/null 2>&1 || { echo "$name: build failed" >>"$OUT"; git checkout -- "$file"; return; }
  node --test "$test" >"$WT/../last-run.txt" 2>&1
  local code=$?
  echo "$name: exit $code; $(grep -E '^. (pass|fail) ' "$WT/../last-run.txt" | tr '\n' ' ')" >>"$OUT"
  grep -E '^not ok|^✖' "$WT/../last-run.txt" | head -5 >>"$OUT"
  git checkout -- "$file"
}

# 1. A blow of 0 written as „−0” again.
probe "bite-minus-zero" src/browser/view/combat-line.ts 's/blow.damage === 0 ? "cios zablokowany"/blow.damage === -1 ? "cios zablokowany"/' tests/view/combat-line.test.mjs
# 2. „cios zablokowany” for every blow.
probe "bite-always-blocked" src/browser/view/combat-line.ts 's/blow.damage === 0 ? "cios zablokowany"/blow.damage >= 0 ? "cios zablokowany"/' tests/view/combat-line.test.mjs
# 3. The shield takes nothing from a blow that a waiting reduction lowered.
probe "shield-ignores-weakened" src/browser/sim/combat.ts 's/const damage = Math.max(0, afterDodge - shieldReduction(fight.character));/const damage = Math.max(0, afterDodge - (fight.pendingReduction > 0 \&\& !fight.pendingDodge ? 0 : shieldReduction(fight.character)));/' tests/sim/shield.test.mjs
# 4. No floor of one minute.
probe "no-floor" src/browser/sim/skills.ts 's/    MINIMUM_ACTION_MINUTES,/    -Infinity,/' tests/sim/skills.test.mjs
# 5. „Długi krok” with three ranks again.
probe "three-ranks" src/browser/sim/data/skills.ts 's/    costs: \[1, 2\],/    costs: [1, 1, 2],/' tests/view/knowledge-lines.test.mjs

node scripts/build.mjs >/dev/null 2>&1
echo "rebuilt at head: $?" >>"$OUT"
git status --short >>"$OUT"
