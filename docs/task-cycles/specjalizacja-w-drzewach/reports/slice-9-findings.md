# Blocking findings of the review of slice 9 (the reviewer's words)

### I-1. The new test file is not formatted, so a gate test fails
- **Place:** `tests/sim/take-back.test.mjs:66-67`, `:86-87`, `:94-95`.
- **What:** Prettier would rewrite the three `buyBranch(...).state` expressions.
- **Why it matters:** `npm test` is red. The invariant `prettier-source-format` and the rule "Formatter" of `guidelines/coding.md` are broken.
- **Evidence:** `npm test -- tests/quality/test_quality_invariants.py` exits 1 (`test_prettier_source_format`; 1 of 8 fails). `npx prettier --check` over `src`, `tests`, `scripts` and `balance` names this one file.
- **Fix:** `npx prettier --write tests/sim/take-back.test.mjs`.
- **Contradiction: yes — invariant `prettier-source-format` (D-32)**

### I-2. The new simulation test is not registered for the mutation tool, so a gate test fails
- **Place:** `stryker.config.json`, `tap.testFiles`. `tests/sim/take-back.test.mjs` is missing.
- **Why it matters:** `npm test` is red. Mutation runs also skip the one simulation test that covers `takeBackBranch`.
- **Evidence:** `npm test -- tests/quality/test_mutation_test_selection.py` exits 1.
- **Already failing on the base:** the same assertion lists five files of earlier slices, missing at `39bb8013` too: `cheaper-spells`, `counter`, `deeper-branches`, `tiers`, `weakening` (`.test.mjs`). Those five are out of scope for this slice, but the test stays red until all six are listed. I did not read the plan, so I cannot say whether a later slice is meant to list them.
- **Contradiction: yes — invariant `mutation-test-selection` (D-94)**

### I-3. No test notices a take-back that erases other branches or acts on the wrong character
- **Place:** `tests/sim/take-back.test.mjs`. It guards `src/browser/sim/skills.ts:367-369` and `:374`.
- **What:** two one-line breaks of required behaviour pass every test of the slice.
  - `const ranks = { ...skill.ranks };` changed to `const ranks = {};` survives. One take-back then removes every rank of the tree, which D-492 *Verification* names as a violation ("one control that takes back every rank of a tree at once"). No case holds a second branch in the same tree.
  - The `find` predicate `entry.id === characterId` changed to `true` survives. A take-back for any character then acts on the first one. No case takes back for character 2. The "unknown character" assertion (`:111`) runs on a state where nobody has a rank, so it passes whatever the lookup returns.
- **Why it matters:** the cases „refuses an unknown character” and „changes the one character alone” pass while what they name is broken. The view case of `judging-cache-gear.test.mjs` also uses character 1 with one branch, so it catches neither.
- **Evidence:** StrykerJS on `skills.ts:358-399` with `take-back.test.mjs` and `skills.test.mjs`: 40 mutants, 34 killed, 6 survived.
  - The two above are real gaps.
  - The other four turn `events: []` into a non-empty list. I judge them not worth pinning.
- **Fix:** add a case with two bought branches of one tree, where the other branch keeps its rank. Add a case where character 2 holds the rank and is the one taken back, with the unknown-character refusal asserted on a state where a rank is bought.
- **Contradiction: no**
