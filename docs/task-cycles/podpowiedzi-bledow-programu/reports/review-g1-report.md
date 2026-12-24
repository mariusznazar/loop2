PASS 9d5f56ba0c55dfcae296d7f28c2011d4068f1308

# Review of the fix of G1, range de25cf8a..9d5f56ba

G1 is fixed. The commit changes only `tests/sim/rule-faults.test.mjs`; `src/` is the same as at de25cf8a. Counts: 0 blocking, 0 Minor, 0 out of scope.

## The finding

| Finding | State | Evidence |
|---|---|---|
| G1 | **fixed** | each of the three removals now fails a test, and passed them all before the fix (table below) |

My own probe, `reports/review-g1-probe.mjs`, changes one line of a copy of the built simulation at a time and runs `rule-faults.test.mjs` as it stands now and as it stood at de25cf8a.

| Line taken out | Test file at de25cf8a | Test file now | Cases that fail now |
|---|---|---|---|
| none | exit 0 | exit 0 | none |
| 99, the check that a rule can be used | exit 0 | exit 1 | "of a branch not bought", "of a rule with a reason of its own", "an unbought patrol does not raise the bound" |
| 122, any condition that names the item counts as a limit | exit 0 | exit 1 | "„Mam co najmniej” is no number" |
| 122, only „Mam co najmniej” added as a limit | exit 0 | exit 1 | the same |
| 373, `every` changed to `some` | exit 0 | exit 1 | "another lacking item is still gathered" |

- Both cases that held nothing before now fail on their own when line 99 goes, not only through the new case beside them.
- "of a rule with a reason of its own" uses a patrol for moss now. The new sub-test shows the same program explained once the branch is bought, so the silence comes from the branch and not from the numbers.
- The expected values agree with D-305. No case was weakened or taken away.

## Critical, Important, Minor

None.

## Declined to judge

None. The Minor findings of the review before (g2, g3, g4, c1) are not in the findings file and stay as reported there.

## Checks

| Command | Result |
|---|---|
| `git rev-parse HEAD`, `git status --short` | 9d5f56ba, clean, before and after |
| `node reports/review-g1-probe.mjs` (from `.runs/review-g1/`) | as in the table |
| `node --test tests/sim/rule-faults.test.mjs` | exit 0, 55 pass, 0 fail |
| ESLint `--max-warnings 0`, Prettier `--check` on the file | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |

The probe used the built files the author left in `dist/`; no file of `src/` is newer than them, and I did not build again. Not run: `npm test` and the other test files, which the change does not touch. Long commands: none.

## Reaches beyond the dispatch

None.

## Working copies

`.runs/review-g1/` is removed; the probe is kept in `reports/` and runs from a directory two levels under the root.

## Unread material

None of the range.

## Searches not found or unclear

None.
