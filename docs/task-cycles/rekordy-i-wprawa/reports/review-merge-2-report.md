PASS 4cddc5c7f36befe97656865c6439c48521182553

# Review of the fix of the blocking findings of the review of the merge (2efc9e328..4cddc5c7f)

One commit, two test files, no product code.

## Findings of the findings file

**1. Three tests failed after the merge: fixed.** The three tests call `nobodyAttacks(t)`, which empties the lands' attackers and restores them after the test. `journey-practice` and `saved-game-records` pass 23 of 23 on the head. Their preconditions of a return are unchanged, and no expectation was loosened.

**2. „one span pays as the same span minute by minute” passed without any payment: fixed.** It calls `nobodyAttacks(t)` and asserts `last.journey.completion`. My own check: in a scratch copy of `dist/`, a return inside a span of more than one minute was made to pay the practice twice. `journey-practice` then ran 9 pass and 1 fail, and the failing test was this one.

## The fix diff

Nothing broken, and no code made to pass a test. The invariant test `journey-practice` now walks without attacks; the practice of a blow of a fight stays held by „a blow of a fight counts by the same rule”. No other place states what the fix altered.

## Findings by grade

No Critical or Important finding. No new Minor finding.

The two Minor findings of the first report (the fight built without `tilesToCamp` in `journey-practice.test.mjs`, and the spans lost after a death in `saved-game-records.test.mjs`, „a span of many minutes raises „Najdalej”…”) are not in the findings file and remain. They block nothing.

## Declined to judge

Nothing new; the four points of the first report stand, each left to a later slice.

## Checks

- `git rev-parse HEAD` = the head; `git status --short` clean.
- `npm run build`: exit 0.
- `node --test --test-concurrency=2 tests/sim/journey-practice.test.mjs tests/sim/saved-game-records.test.mjs`: 23 pass, 0 fail.
- `npx prettier --check` and `npx eslint` on both files: exit 0.
- The break described under finding 2: 1 fail of 10, as expected.
- Not run: the full suite and the directories (the user's limit), `tests/quality`, the foundation check (the diff changes no `decision:` or `invariant:` line and no quotation), a walk (tests alone changed).

## Reaches beyond the dispatch

none

## Working copies

`.runs/review-merge/copy/` (scratch copy of `dist/` and `tests/sim`): removed. `dist/` of the task worktree was rebuilt.

## Unread material

none

## Searches not found or unclear

none
