PASS aab43fa5c6d5a3bd7aea0efc70933ec3ebc092a2

Range `7235ea965..aab43fa5c`: one commit, 9 added lines in `tests/sim/rule-signs.test.mjs`, no product code.

## Findings of the findings file

1. Minor, `src/browser/sim/combat.ts:699-701`, no test of the flight by „Podmuch”: **fixed**. The new test „no defence wins where the character flees by „Podmuch” in its turn” passes on the head. With `outcomeOf(after) === "creatureDeparted"` replaced by `true` it is the only test of the file that fails, with `[12, 11]` for `[12, null]`.

## New findings in the fix diff

- Critical: none
- Important: none
- Minor: none

The expected value follows from D-309 with D-146, not from the code's own answer. The `decision:` line quotes D-309 as the neighbouring tests do. No existing test changed. No other place states what the fix altered.

## Declined to judge

none

## Checks run

| Check | Result |
| --- | --- |
| `git rev-parse HEAD` | the head given |
| `node --test tests/sim/rule-signs.test.mjs`, in a copy | exit 0 |
| same, with the break above in the copied `dist/browser/sim/combat.js` | exit 1, the new test alone, as meant |
| `npx prettier --check` and `npx eslint` on the test file | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |

The copy took the `dist/browser` built in the reviewed worktree; I did not build it anew, as the range changes no source.

Not run: the whole `npm test` and the gate (CI runs them); mutation testing (the guidelines keep it out of the review of a fix, D-94). No check ran longer than 15 minutes.

## Reaches beyond the dispatch

none

## Working copies

`.runs/review-whole/`: a copy of `dist/browser`, `tests/sim` and `package.json`, with logs. Removed.

## Unread material

none

## Searches not found or unclear

none
