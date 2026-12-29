PASS 93798ceb0eb6008bf03cd0b0731ddec86ef2fc09

Review of the reconciliation with the target branch: merge `93798ceb0`, parents `f289e2c7b` (task) and `090605bd1` (main), merge base `5bf7a58e5`.

## Findings

- Critical: none.
- Important: none.
- Minor: none.

## What the verdict rests on

- **The merge adds nothing of its own.** `git merge-tree --write-tree` of the two parents gives the tree `be6ec86c8`, the same as the tree of the merge commit, so no hand edit is hidden in it.
- **The simulation.** Main moved `buyBranch` and `takeBackBranch` to `branch-ranks.ts`, `sameData` and `programById` to `program-lookup.ts`, and `keptPieceByPiece` to `piece-keeping.ts`. None of them reads the cooling or a map's temperature. The task's new function `mapCooling` stays in `body.ts` and adds no import to a file of the simulation, so it closes no circle (D-1040); the test of the invariant `simulation-import-cycles` passes on the merged tree. The only new import of it in the product is from `src/browser/view/body-row.ts`, outside the scope of D-1040.
- **The rule of cooling.** `body.ts`, `balance.ts` and the view hold the rule of D-58 and D-387 on the merged tree. No file of `src`, `tests`, `balance` or the skills still holds the former number 0.002 or the former reckoning from the starting temperature.
- **The three files both sides changed.** `foundations/decisions.md`: main only added D-1040, and the task's D-58, D-387, D-388 and D-1029 stand beside it with no contradiction. `tests/sim/judging-record.test.mjs` and `tests/sim/loop.test.mjs`: main changed imports, the task changed expected minutes (239 and 76), and both are present.
- **Tests one side alone changed.** Every name that a `.mjs` file of `tests/`, `balance/`, `scripts/` and the skills takes by a static import from the built game is exported by the file it is taken from: 4786 names, 0 missing. No loaded name in `compose-state.mjs` points at an old place.

## Declined to judge

- Whether main's rebuild leaves the game's play unchanged (the identical `sweep` that `guidelines/coding-simulation-module.md` asks for): it belongs to main's own request, merged before this reconciliation.
- The values of the temperatures and of the cooling: reviewed in the reviews of the whole change and of the return step.

## Checks

Run through the shared queue `heavy.py`, with two test processes and 16.6 GB of memory free before the start; 1 min 40 s together.

- `npm run typecheck`: exit 0.
- `npm run build`: exit 0.
- `node --test --test-concurrency=2` on `tests/sim/` `import-cycles`, `judging-record`, `loop`, `cooling`, `body` and `data`: exit 0, 196 passed, 0 failed, 0 skipped.
- `node --test --test-concurrency=2` on the other `*.test.mjs` files of `tests/sim/` and `tests/view/` that main changed, and `tests/view/body-row*.test.mjs`: exit 0, 597 passed, 0 failed, 0 skipped.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- A script that compares the names imported from `dist/browser/` with the exports of the sources: exit 0, 0 missing.

Not run: the full `npm test`, by the human's instruction in the handoff; CI on the request runs it. So `tests/balance/`, `tests/browser/`, `tests/quality/` and the invariants in Python are unverified on the merged tree by this review.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- D-1040 and the invariant `simulation-import-cycles`: the entries main brought.
- `reports/temperatures.md`, its first 60 lines: to see which temperatures the task set.
- Tests outside the handoff's list, as given under Checks: main changed them, and they had not run with the task's cooling.

## Working copies

- `.runs/review-merge/` held two scripts and the output of the run; removed.
- The build and the tests ran in the reviewed worktree itself, whose HEAD is the reviewed commit. That rebuilt the ignored `dist/`; no tracked file changed (`git status` is empty).

## Unread material

None of what the dispatch names. The rest of both diffs I read in part: the task's changes of tests outside the shared files only by their imports and by searches, and main's changes of code by their changed lines, not whole files.

## Searches not found or unclear

none
