# Fix of the findings of the review of the return step

**Status:** done

## Commit and files

- `caf9d9d22` on `task/rekordy-i-wprawa`, on top of `3a3b7bf76`, not pushed.
- `foundations/decisions.md` +5 -9
- `tests/sim/journey-practice.test.mjs` +51 -11
- `tests/view/journey-records-card.test.mjs` +28 -0

## Findings

1. **D-1532 held by a test that changed no program: fixed.** The test now edits the copy with `inJourney` and `setProgram`, then switches with `inJourney` and `switchProgram`. After each it compares for equality the characters of the team (records included), the journey's practice, threshold, `farthest`, `farthestBefore`, backpack and backpack pieces, from a state that holds both loot and practice. *Verification* of D-1532 is `none`. Shown by breaking the built `outing.js`: an `inJourney` that empties the practice on a change of the copy makes the test fail, and so does one that empties the backpack; restored, it passes.
2. **D-447, no test of the screen Postać giving no records: fixed** with a test, with the line `decision:` D-447: the screen Postać of a character with records 31 and 18 holds neither number and none of the words of the line. The part left the unchecked list of D-447. Shown by breaking the built `character-screen.js` to print the farthest under the name: the test fails; restored, it passes. The test reads the screen as it first stands and does not open the other tabs.
3. **D-200 named a held part as unchecked: fixed.** `tests/sim/journey-beside.test.mjs` holds it, as the finding says. The part and its violating example are out; the other two parts stay, and the violating example for the second is now "a rank bought for a travelling character while a manual map run goes on".

## Correction to the return step's report

`return-step-report.md` is left as written. In its **Parts and their checks:** these lines are superseded:

- D-200, bought after the journey's end it acts from the next start: `journey-beside.test.mjs` (not unchecked).
- D-447, the screen Postać gives no records: `journey-records-card.test.mjs` (not unchecked).
- D-1532, a change of the program alters neither records, practice nor loot: `journey-practice.test.mjs` (no part unchecked).

## Checks

- `node --test --test-concurrency=2` on the two changed test files: 20 pass, 0 fail, exit 0.
- `npx prettier --check` and `npx eslint` on the two files: exit 0.
- `npm run build`: exit 0, run again after the deliberate breaks of `dist`.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- The test of D-1532 failed twice while being written, on my mistakes in it (an import of a function that does not exist, then a wrong shape of a program), exit non-zero both times; no product code was at fault.
- Not run: the other test files, the full set and whole directories (the user's limit).
- Own-work check: the requirement most likely missed was that the new tests catch the break they name; the three deliberate breaks above each gave exit 1, and exit 0 after restore.
- Walk: none, a fix of findings.

## Other places that state what changed

The changed *Verification* fields of D-200, D-447 and D-1532 are stated elsewhere only in `return-step-report.md`, named above. No code was taken over.

**Defects left uncorrected:** none beside the findings. The two points under "Observed, not corrected" of the return step's report stand.

## Choices

- A test in place of the removed pair for D-447; rejected: putting the pair back. Cost if wrong: 28 lines of test.
- The D-447 test stands in `journey-records-card.test.mjs`, beside the other lines of D-447; rejected: `character-screen.test.mjs`. Cost if wrong: a move.

## Reach, copies, material

- Reach beyond the dispatch: `tests/sim/program-fixture.mjs` (the shape of a program), `tests/sim/journey-beside.test.mjs` (the test of finding 3, and how it adds a second program), `src/browser/sim/outing.ts` and `programs.ts` (`inJourney`, `switchProgram`).
- Working copies: two edit scripts under `.runs/`, removed. The built files broken on purpose were restored and then rebuilt.
- **Unread material:** none of the dispatch; `fix.md` and the findings file read whole.

**Searches not found or unclear:** a function `addProgram` in the simulation, which I assumed and which does not exist; the test adds the second program to the state's list, as `journey-beside.test.mjs` does.
