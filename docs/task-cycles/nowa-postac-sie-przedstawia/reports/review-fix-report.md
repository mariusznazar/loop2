PASS 8e3ac742e48e44ada93fd0e80ef05f2964ca90eb

Review of the fix `18dff0c49..8e3ac742e` against `reports/review-whole-findings.md`. No finding remains, no new Critical or Important finding, one new Minor.

## Findings of the file

| # | State | Evidence |
|---|---|---|
| 1 | fixed | `spentAtLoad` in `tutorial-tracker.ts` takes a meeting already standing as spent when `hints.restored` is true. My probe `reports/review-whole-probe-reload.test.mjs`, which failed on the old head, passes: after the reload the step of the discovery stands and no window. The new test also holds the next entry to Siedziba and a reload at a first meeting in a game whose hints were never brought back. `follow()` frees the spent meeting once its band goes, so nothing is lost for later. |
| 2 | fixed | Group lines go through the same check as rule lines (`say`). My probe `reports/review-whole-probe-groups.test.mjs` gives one line, count 2 of 2. New test. |
| 3 | fixed | New test. I repeated both surviving mutations on the built file (`<=` for `<`; the first part whatever its cause): the test fails for each. |
| 4 | fixed | The header names `tests/view/unusable-rules-card.test.mjs`. |
| 5 | fixed | `keptOut` in `trip.ts` is asked by both. The reason for not asking `letsIn` in `admittedTake` is right: a map that lets nothing in would lose the count of what is clipped. |
| 6 | fixed | Only the two spaces changed in D-482. |
| 7 | nothing to change in the tree | The move is now named as a choice in the fix report, as the finding asked. |

Accepted cost of finding 1, which I agree with: once hints were brought back in a game, a reload at a fresh meeting whose window was not closed moves that window to the next entry to Siedziba. D-1019 allows it.

## New findings in the fix diff

### Critical, Important

None.

### Minor

**8. Two comments no longer tell the whole of `spent`.** `src/browser/view/tutorial-tracker.ts`: the comment over `createTutorialTracker` says "the memory starts empty", and the one over `spent` says "The occasions that went on at a restore", while `spent` now also starts with the meetings of `spentAtLoad`. A later reader may take the set for empty at the start. Blocks nothing.

## Declined to judge

- The second matter of the fix report (the main button in a window of 720 px) changed no code. Its measurements I did not repeat.

## Checks run

In a fresh worktree at `8e3ac742e`, after `npm ci` (exit 0) and `npm run build` (exit 0).

| Command | Result |
|---|---|
| both probes, `node --test` | exit 0 |
| `node --test --test-concurrency=2` on every `tutorial-*` file, `unusable-rules`, `trip` (both), `kept-out-items`, `gone-parts`, `condition-tree`, `unusable-rules-card`, `send-card`, `send-lines` | exit 0, 379 pass |
| `tests/sim/unusable-rules.test.mjs` with each of the two mutations | exit 1 each, as it should |
| `python -B scripts/test.py tests/quality/test_function_and_file_size.py` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| ESLint and `prettier --check` on the five changed code files | exit 0 each |

Not run: the full gate, forbidden by the handoff; CI on the request. A new Stryker run: the two mutations that mattered were repeated by hand. The `sweep` was not repeated: the fix touches in the simulation only `trip.ts`, one condition given a name of its own with the same value, and `unusable-rules.ts`, which no map run calls. The fix was not seen in a browser by the author or by me; the reload is shown on jsdom with a second real store.

Commands over 15 minutes: none.

## Reaches beyond the dispatch

`src/browser/view/tutorial-moments.ts` (`stateMomentLasts`), which the fix calls.

## Working copies

`.runs\review-whole\head`, a worktree at `8e3ac742e`, and its directory `review-whole`: removed.

## Unread material

none

## Searches not found or unclear

none
