PASS 0eb963a8f10060ddd880e40a4ff832f2b6dc07ca

Review of the fix of I1 and I2 of `review-return-report.md`, range `035271cef..0eb963a8f`. HEAD is the head given and the tree is clean.
No blocking finding, no new Minor finding, none out of scope.

## Findings of the file
- **I1, D-487: fixed.** The case at `tests/sim/fight-turns.test.mjs:753` now takes the expected number from `ACTIONS.dodge.dodgeChance`, the number the fight draws with (`src/browser/sim/combat.ts:318`). With "70 %" written by hand and a chance of 60, the case fails; before the fix it passed. A hand-written number equal to today's chance still passes, and *Verification* names that part as unchecked again, with its half of the pair.
- **I2, D-580: fixed.** The new case in `tests/sim/combat-effects.test.mjs` carries the line `decision: D-580` and gives „Kopnij” a stun in its data row. Its expected values are written by hand and it restores the row after itself. It fails where the engine keeps effects for spells, and where the engine writes the number of turns itself. *Verification* now names one part as unchecked, how the spells of the mage differ, and the pair covers it. The words of the sentence are unchanged and its lines are wrapped.

## The fix diff
Nothing broken by it: no source changes, no code made for a test, and the quotation of the new line stands in the entry. I found no other place that states what the fix altered.
M1, M2 and M3 of the first review stay as they were. They block nothing, and the author's report lists them as left.

## Declined to judge
none

## Checks
- `node .runs/review-return/probe.mjs`: on a copy of `dist` and `tests/sim`; unchanged, `combat-effects` 2 of 2 and `fight-turns` 39 of 39; each of the three breaks makes the case it aims at fail. Kept as `reports/review-return-fix-probe.mjs`; to repeat, copy `dist`, `tests/sim` and `package.json` to `.runs/review-return/w/`.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors
- `npx prettier --check` on the two test files: exit 0
- Free memory before the tests: 18.8 GB. `dist` was not rebuilt, as the range changes no source.
- Not run: the full suite (CI on the request).

## Reaches beyond the dispatch
- `src/browser/sim/combat.ts`, `dist/browser/sim/combat-spells.js`: which number the dodge is drawn with, how an effect is laid.

## Working copies
`.runs/review-return/`: removed.

## Unread material
Of the author's report, the added section was read now; the rest at the first review.

## Searches not found or unclear
none
