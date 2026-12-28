PASS 39579169f7720b9870a7e10c61135344d53ff6f3

Review of the fix of the return step's finding, range `db960cc21..39579169f`.

## The finding

1. **No test holds that a pick made in the card leaves the pick of „Cała drużyna” alone: fixed.** The case at `tests/view/maps-who.test.mjs:212` now picks Kuba in the card with Ola picked over the maps while „Cała drużyna” holds Ola, and expects Ola after the return to „Cała drużyna”. With the leak put in the built `card-pick.js`, that case fails at line 249, expected Ola, got Kuba; on the whole code all 13 pass. D-1015's *Verification* `none` is therefore true.

## Findings in the fix

### Critical

none

### Important

none

### Minor

- `tests/view/maps-who.test.mjs:239` and `:242`: `await close();` stands twice in a row, once before the new comment and once after it. The second does nothing, since the page is closed already. It blocks nothing; deleting one line is enough.

Out of scope: none. The fix changes one test and no product code; no other place states what it altered.

## Declined to judge

- The head comment of `src/browser/view/card-pick.ts` cites D-329 and not D-1015, as the fix report notes: outside the fix diff, and it states nothing untrue.

## Checks

| Check | Result |
|---|---|
| `git rev-parse HEAD` | the head given |
| `node leak.mjs`: `node --test --test-concurrency=2 tests/view/maps-who.test.mjs` on a copy, whole | exit 0, 13 of 13 |
| the same with the leak | exit 1, 12 passed, 1 failed, the case of the finding |
| `eslint`, `prettier --check` on the test file | exit 0 each |
| `foundation_check.py` | exit 0, 0 errors |

Not run: `npm test`, as the handoff gives. The copy took the built `dist/` of the worktree, since the range changes no source. No check ran longer than 15 minutes. The probe is kept as `reports/review-fix-return-probe.mjs`; it runs with the copy below in place.

## Reaches beyond the dispatch

none

## Working copies

`.runs/review-return/` (a copy of the head commit from `git archive` with `dist/`, and the probe): removed.

## Unread material

none

## Searches not found or unclear

none
