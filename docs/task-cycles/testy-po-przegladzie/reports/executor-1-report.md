# Report: executor-1, slice 1 (tests of reading old saves, first part)

**Status:** done

No defect of the game was found, so none that damages or loses a player's save. Nothing changed in `src/`, `scripts/` or `balance/` (`git diff --stat ecce0ee51 HEAD -- src scripts balance` prints nothing).

## Files and commits

- `tests/sim/carried-save.test.mjs` +16 -0
- `tests/sim/carried-team.test.mjs` +32 -0
- Commit: `ff75ddf8a` test(simulation): hold the reading of a piece of another kind and of two carried characters of one number
- `tests/sim/carried-versions.test.mjs` and `tests/sim/carried-programs.test.mjs`, also in the slice's *Change*, needed nothing.

## Each behaviour: the break and the test that failed

The breaks are in `src/browser/sim/`, one at a time, each undone by the script after its run. Script, list and outputs: `reports/executor-1-break.py`, `executor-1-breaks.json`, `executor-1-breaks*.log`.

| Behaviour | Break | Test that failed |
|---|---|---|
| `at < seen` (carried-save.ts) | S1 `at <= seen` | existing: "a gone discovery is lost and named and lowers what was seen by itself alone..." and "a gone tree from the middle of the list is no discovery..." (carried-save) |
| | S2 the position condition removed | the same two, existing |
| | S3 `at < seen - 1` | existing: "a gone tree from the middle of the list..." |
| `ownerPlace` (carried-closing.ts) | O1 always the first character of the number | existing: "of two characters of one number the loop is of the one still carried..." (carried-save) |
| | O2 no fallback to a lost character | existing: "a lost character's gear reaches the chest once, from its loop..." (carried-save) |
| | O3 the last carried character of the number, not the first | **new**: "of two characters of one number both still carried, the loop is of the first, and the second keeps its own gear" (carried-save). No existing test failed. Under the break the second character's club is gone. |
| Piece of another kind than the item (carried-team.ts) | P1 the slot takes any piece: `spare !== undefined` for `spare?.kind === id` where the item fits | **new**: "a slot whose piece is of another kind than its item loses the item, named, and keeps the piece for the chest" (carried-team). No existing test failed, the sweep of hostile values included. |
| | P2 the same change where the item does not fit its slot | the same new test. No existing test failed. Under the break the piece is dropped with no word. |
| Skill under a key the game no longer has | K1 the gone skill dropped unnamed | existing: 4 tests of carried-save, among them "a gone skill is named only where practice in it is lost..." |
| | K2 a gone skill with unreadable practice unnamed | existing: "a gone skill is named only where practice in it is lost, an unreadable practice among it" |
| `judgingResets` (carried-team.ts) | J1 the saved count not carried (always 0) | existing: "every field of a full document of the current version is carried or listed as skipped" (carried-fields) |
| `changedSlots` (carried-closing.ts) | C1 a changed slot stripped from the character with the outing's | existing: "gear of a gone slot the player changed during the loop reaches the chest beside the gear of the loop" |
| | C2 the outing takes over a changed slot it does not hold | existing: "gear the player changed stays on the character alone where the outing's gear cannot be read" |

Expected values of the new tests: D-206, "A bad or unknown value takes with it only the thing it belongs to" (the `decision:` line of both), written out in the tests.

**Left without a test, on purpose:**

- J2, an unreadable `judgingResets` read as 1 instead of 0: no test run failed. No player can see the difference: a carried game is made at a new moment and shows no remembered judging (D-206, D-441), and no foundation entry names the count.
- By reading only, not run: the check `spare.kind === item` in `pileItem` cannot be reached with another kind, since both callers pass a piece of the item's kind; the fallback `places[0]` against another lost character of the same number differs only between two characters that are both lost.

## Checks

- Memory: 12.9 GB free at the start. `node_modules` present, so no `npm ci`.
- New tests on the breaks (`break.py ... P1 P2 O3`): each run exit 1 with the new test failing: O3 test 17, `null !== club`-type assertion on Bea; P1 and P2 test 65. Output in `executor-1-breaks-after.log`.
- `npm test -- tests/sim/carried-save.test.mjs`: exit 0, 53 of 53.
- `npm test -- tests/sim/carried-team.test.mjs`: exit 0, 29 of 29.
- `npm test -- tests/sim/carried-fields-versions.test.mjs`: exit 0, 1 of 1.
- `npx prettier --check` and `npx eslint` on the two files: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 2 errors (`tests/quality/test_quality_invariants.py:118`, quotation of D-433; `foundations/invariants.md:972`, `account-email-via-outsider`). The same 2 errors and exit 1 on the base `ecce0ee51` in a working copy, so not this slice's. Its listed line on `eslint-source-rules` shows on both too.
- Not run: the full gate and `tests/quality` (not in this slice's checks).
- Not run against the breaks P1, P2, O3: `carried-fields.test.mjs` for O3 and `carried-fields-26` to `-39` for all three. They carry valid saves and compare what removing a field does; a valid save holds neither a mismatched piece nor a repeated number. That is an argument from the code, not a run. P1 and P2 did run against `carried-fields.test.mjs` and the sweep.

## Own-work check

Requirement most likely unmet: "tests added only where no existing test fails". Check: every break that survived the narrow files was run against the other reader test files (16 files, sweep skipped: `executor-1-breaks-wide.log`, 0 failing for O3, P1, P2, J2), and P1 and P2 against the whole of `carried-save.test.mjs` with its sweep plus `carried-fields.test.mjs` (`executor-1-breaks-full.log`, 0 failing). J1 failed there, so it got no new test. O3 was not run against the sweep, which checks only that nothing throws and the load accepts.

The first version of the O3 test failed on unbroken code (`null !== 'stone'`): its input was wrong, since a stone fits no hand and goes to the chest. The second character now holds a club; the test then passed clean and failed on O3.

A first run of all breaks over all reader files was stopped by me after three breaks began, because the sweep (about 290 s a run on this computer) would have taken the command past 30 minutes. The source was restored with `git checkout -- src` and checked clean. The later runs replaced it.

## Choices

- One test for both mismatch breaks, over the two slots (hand, head). Rejected: two tests. Cost if wrong: a failure names the slot in its message, not in the test name.
- The O3 test stands on D-206 and not D-546: the fault is a repeated number taking the gear of another character. Cost if wrong: one `decision:` line to move.

## Walk

The change alters no behaviour a user sees: tests only.

**Other places that state what changed:** none. The change adds two tests and alters no count, name, list or rule a file states; no code was taken over.

## Reach beyond the dispatch

- Body of pull request 233 (`gh pr view`), to see whether it names the mutants more closely; it does not.
- D-441 (`foundations/decisions.md:15190`) and `src/browser/view/judging-cache.ts` (lines around 400), to find what `judgingResets` is for.
- `src/browser/sim/closed-outings.ts`, `carried-numbers.ts`, the start of `pieces.ts`, for how gear returns and numbers are given.
- `tests/sim/carried-fields-fixture.mjs`, the start of `carried-programs.test.mjs`, `src/browser/AGENTS.md`, `.runs/heavy/heavy.py`.

## Working copies

- `.runs/executor-1/` (break script, lists, logs): removed; what the report needs is copied to `reports/executor-1-*`.
- `.runs/executor-1/base` (worktree of `ecce0ee51`): removed with `git worktree remove --force` and `git worktree prune`.

**Unread material:** none.

**Searches not found or unclear:** no foundation entry names `judgingResets` or says what an unreadable one reads as.

## Problems observed

- `tests/sim/carried-save.test.mjs` takes about 290 s alone on this computer under load, nearly all of it the sweep "no value a document can hold"; the other carried files run in about 1 s. Breaking by hand is practical only with that test skipped (`--test-skip-pattern`) and run for survivors.
