PASS b4b324df0ade2d4c68861030ad857c5c0d925b20

Review of the fix, range 2ee776727..b4b324df0. No blocking finding. The findings file holds Minor findings alone.

## Findings of the file

1. **The search for thresholds passes in silence over a computed number — fixed.** `numbersIn` now takes a literal, a named constant of the text, an entry of a table of the text and `??` between these, and fails on anything else. The key `"version"` read from the document has to become a variable `version`, which the search follows. My two breaks that passed before, a threshold as `ANNOUNCED_MOVES_FROM - 7` and the version read a second time, now end with exit 1, and the message names the expression. The reader as it is still passes, and the control test holds six new cases.
2. **The comment on `PARTS` says more than the division does — fixed.** It now says that the sum of the work of a part is evened out, not the number of the longest files in it, which is what the table does.
3. **One sentence of the testing guidelines fits no longer — fixed.** The passage on the places taken out names the file of an older version as its subject, and the test of the groups has its own clause, which agrees with `checkGroupIsReadAlike`.

None was contested.

## New findings in the fix

### Critical

none

### Important

none

### Minor

none

No place was left that still states what the fix altered: step 5 of `guidelines/coding-saved-game.md` already asks for a comparison of `version` with a number, the form the test accepts. No code was made to pass a test, and no assertion was weakened.

## Declined to judge

none

## Checks I ran

- `reports/review-fix-probes.sh`, through the queue, on a copy of `dist/`, `carried-save.ts` and `tests/sim/` of the head: `carried-version-groups.test.mjs` on the unbroken reader exit 0, 4 pass; on the arithmetic threshold exit 1; on the second reading exit 1. In both breaks only the test of the thresholds fails, as it should. The breaks were made in the source text the search reads, not in `dist/`.
- `npx prettier --no-config --no-editorconfig --check tests/sim/carried-version-groups.test.mjs` — passes.
- `python -B .the-way/instruction-files/check_instructions.py` — 0 errors, 0 warnings. `python -B .the-way/elements/common/foundation_check.py` — 0 errors.
- Read, not repeated: the author's runs in `reports/fix-probes.log` of my probes A to G, of breaks 3, 7, 9 and 10 and of three test files of `tests/quality/`.
- Not run: the full gate, by the handoff. I found no CI run for this commit when I looked, so the results of CI on 2ee776727 do not cover this head; the run on the last head is still due.

No check ran longer than 15 minutes.

## Reach beyond the dispatch

none

## Working copies

`.runs/review-whole/` held the copy `new/` of the head and the script. Removed. Kept in `reports/`: `review-fix-probes.sh`, which expects that copy.

## Unread material

none

## Searches not found or unclear

none
