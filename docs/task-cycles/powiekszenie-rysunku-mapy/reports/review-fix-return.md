PASS cf620659dfab46a2c081f893b51d4e726506fbdb

Review of the fix of the finding of the return step's review, range `b53c93dee..cf620659d`. Blocking: 0. Minor: 0. Out of scope: 0.

## The finding

### 1. The assertion the step adds cannot fail, and D-1100 leaves the part it stands for unnamed as unchecked: **fixed**

- `tests/view/map-window.test.mjs`, first case: the fixture's program is now `explore` then `wander`, so the 200 minutes change what is drawn. Two preconditions hold that the small line and the small drawing differ from what the window showed before. The comparisons of the drawing and of the line now fail for a window that does not follow the map run.
- Second case: the hovered tile is a revealed one other than the character's, and the line of the window must differ from the one before the hover.
- The comment "far enough for more than one tile to be revealed" is now true: the second case finds a revealed tile other than the character's, by a precondition that passes.
- D-1100, *Verification*, unchanged: right. The two cases now hold "the drawing and the line in the window follow it and share one marked tile", so there is no part left to name there.

Evidence, each a build of a worktree of the head followed by `node --test --test-concurrency=2 tests/view/map-window.test.mjs`:

| Code | Exit | Result |
|---|---|---|
| head, run three times | 0 | 12 pass each time |
| `review-return-probe-frozen-line.patch` | 1 | 2 fail: "the line of the window follows it too", "the line gives the hovered tile, not the character's" |
| `review-return-probe-frozen-state.patch` | 1 | 1 fails: "the large drawing follows the map run" |
| `tileLine(state, null)` in place of `tileLine(state, hovered)` in `MapWindow` of `src/browser/view/map-card.tsx` | 1 | 1 fails: "the line gives the hovered tile, not the character's" |

## Critical, Important, Minor in the fix diff

none. No assertion was weakened: the equality of the two lines in the second case stays, and a check of difference stands before it. The other cases share the changed fixture and pass; their preconditions of a revealed tile and of a mark hold. The expected values come from the difference and the agreement of the two drawings, not from a recorded output. No product code changed.

## Declined to judge

none

## Checks

| Command | Exit | Result |
|---|---|---|
| `git rev-parse HEAD` | 0 | the head given |
| `npm ci` through `heavy.py`, in the worktree | 0 | |
| the build and the tests of the table above | as given | |
| `prettier --check` and `eslint` on `tests/view/map-window.test.mjs` | 0 | clean |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors | |
| `git diff --check` of the range | 0 | |

Not run: the full `npm test` (left to CI by the handoff), `tests/browser`, `tests/quality` and the rest of `tests/view`: one test file changed, which no other file imports. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

none

## Working copies

`.runs/review-return/wt`, a worktree of the head: removed with `git worktree remove --force`, then `git worktree prune`; its parent directory `.runs/review-return` removed too.

## Unread material

none

## Searches not found or unclear

none
