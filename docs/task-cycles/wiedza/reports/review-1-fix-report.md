PASS 2b7844ae1b149a28192d7720d8484475e4125b36

# Review 1, the fix of slice 1

Fix range `23cf7cb0..2b7844ae`, one commit, `2b7844ae`. `git rev-parse HEAD` in the worktree is `2b7844ae`, the head given. The fix changes `stryker.config.json` (+1 line) and `tests/sim/knowledge-seen.test.mjs`.

The bounds of this review are the findings file `reports/slice1-fix-findings.md` (I1 and I2) and the fix diff (`.the-way/task-cycle/review/fix.md`).

## Findings of the findings file

**I1 — fixed.** `stryker.config.json` now lists `"tests/sim/knowledge-seen.test.mjs"` in `tap.testFiles`, after `judging.test.mjs`, so the invariant `mutation-test-selection` holds again.
Evidence: at `2b7844ae`, `npm test -- tests/quality/test_mutation_test_selection.py` exits 0. At `23cf7cb0` it exited 1.

**I2 — fixed.** The case "one list grown" is now a table, `GROWN`, over all five kinds. For each kind it grows that list alone beyond a new game's counts: trees 2 > 0, actions 2 > 1, conditions 2 > 1, items 2 > 0, creatures 1 > 0. Each case then asserts three things:
- the result is a new state;
- every count is at the length of its list;
- the deep-frozen argument is unchanged, and nothing but the counts differs.

Evidence:
- `npm test -- tests/sim/knowledge-seen.test.mjs` exits 0 with 10 pass, among them the five cases "an entering that finds only the list of {kind} grown …".
- StrykerJS: `node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate "src/browser/sim/knowledge-seen.ts"` exits 0. It killed 28 of 28 mutants, 100 % (before the fix: 20 killed, 8 survived). This was my own run, not the executor's. It used every test file of the runner's list except the three that Slice 2 repairs (`previous-programs`, `saved-game-pieces`, `saved-game-spells`), so it is not confined to the new test.

## The fix diff

The fix adds no new Critical or Important finding. Nothing in the product code changed. The expected counts are written out in the test, and only the grown kind's count is taken from the length of that case's own input list.

The trust boundary `src/browser/sim/saved-game.ts` is untouched by the fix, so the hostile-input check of the first review stands. `tests/sim/saved-game.test.mjs` was not changed either.

### Minor (new, in the fix diff)

**N1. The comment on `GROWN` says each list grew by one thing; trees and items grow by two.**
`tests/sim/knowledge-seen.test.mjs`, the comment over `GROWN`: "A list of the Understanding that grew by one thing beyond the counts of a new game, for each kind." The lists of trees and items each hold two things above a new game's 0, and the others hold one more. The tests stay correct whatever the comment says. A suggested wording: "…that grew beyond the counts of a new game…".

### Minor findings of the first review (not in the findings file)

M1 (the comment on `knowledgeSeen` in `types.ts`) and M2 („kluczów” in `guidelines/testing.md`) were not part of this round and remain. Neither blocks.

## Declined to judge

none

## Checks run

- `npm test -- tests/quality/test_mutation_test_selection.py`, in the reviewed worktree (Python, no build): exit 0.
- `npm test -- tests/sim/knowledge-seen.test.mjs`, in a worktree of `2b7844ae`: exit 0, 10 pass.
- StrykerJS on `src/browser/sim/knowledge-seen.ts`, in the same worktree, with the copy's list missing only the three files Slice 2 repairs: exit 0, 28 of 28 killed, 2 min 31 s.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1 with the same 7 errors as at `23cf7cb0`. They are 6 quotations of D-416 in `tests/view/knowledge-lines.test.mjs` and `tests/view/knowledge-screen.test.mjs`, and `understanding-order` cited by no test, all from later slices. None comes from the fix.
- Not run: the full gate (held back by the handoff). `tests/sim/saved-game.test.mjs` and the other checks of the first review were not repeated, since the fix touches none of the files they exercise.

No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `.the-way/task-cycle/review/fix.md`, read whole, as the method gives for the review of a fix.

## Working copies

- `.runs\review-1\head`: a detached worktree of `2b7844ae`, with junctions to the reviewed worktree's `.the-way` and `node_modules`. Its `stryker.config.json` had the three Slice 2 files taken out. Logs were kept in `.runs/review-1/`. Removed: junctions unlinked first, then `git worktree remove --force` and `git worktree prune`, then the directory `.runs/review-1` deleted. Afterwards the reviewed worktree was clean, still at `2b7844ae`, and its `node_modules` and `.the-way` were intact.

## Unread material

none — the findings file, the fix report, `fix.md` and the whole fix diff were read.

## Searches not found or unclear

none
