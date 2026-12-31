# Author fix report — porzadek-po-tuszach-zasady

**Status:** done

Commit `aab43fa5c` test: :white_check_mark: pin that no defence wins after a flight by Podmuch (on the reviewed head `7235ea965`; `tests/sim/rule-signs.test.mjs` only, not pushed).

## Findings

1. Minor, no test holds that the creature gets no strike where the first turn ends by flight — **fixed**. New test „no defence wins where the character flees by „Podmuch” in its turn”, with the finding's probe asserting `[12, null]` and a `decision:` line quoting D-309. No product code changed.

## Checks

| Command | Exit | Note |
| --- | --- | --- |
| `npm run build` | 0 | |
| `node --test --test-name-pattern="flees by" tests/sim/rule-signs.test.mjs` | 0 | |
| same, with `outcomeOf(after) === "creatureDeparted"` replaced by `true` in the built `dist/browser/sim/combat.js` | 1 | fails as meant: `[12, 11]` for `[12, null]`; the built file restored and compared with `cmp` |
| `node --test --test-concurrency=2 tests/sim/rule-signs.test.mjs` | 0 | 66 pass |
| `npx prettier --check`, `npx eslint` on the test file | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |

Not run: the whole `npm test` and the gate, by the rules of this computer. Long measurements left: none. No check over 15 minutes.

## Own-work check

Requirement most at risk: the new test fails for the break the finding names, not only passes. The broken run above shows it.

## Other places that state what changed

None: one added test.

## Working copies

`.runs/author/` (edit script, a copy of the built `combat.js`, logs), made by me and removed.

## Unread material

none beyond what the first report names.

## Searches not found or unclear

none
