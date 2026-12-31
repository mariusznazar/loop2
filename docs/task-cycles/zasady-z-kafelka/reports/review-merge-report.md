PASS 092ce3bf24e871c83d68844c6541fa15b3a1d15f

Review of the reconciliation with the target branch: merge of `73dd123c6` (task) and `abdc759a4` (`origin/main`), merge base `152fb7732`.

## Findings

Critical: none. Important: none. Minor: none.

What was judged:

- **The merge adds nothing of its own.** `git show --remerge-diff` is empty, and the diff first parent..merge has the same size as the diff base..`origin/main` (18 files, 275 insertions, 158 deletions).
- **Files both sides changed:** only `src/browser/sim/waited-things.ts` and `guidelines/coding-simulation-module.md`. The first takes `madeBy` from `action-products.ts` and `suppressedOn` from `surroundings.ts`; its read by the map's name is for a loop that waits at the camp, a place before a run (point 4 of *To do*). The second holds both new rows, in alphabetical order.
- **What main brought asks nothing about the place.** `action-products.ts`, `camp-pick.ts`, `camp-landing.ts` and `dressing.ts` read neither the temperature nor the suppressed skills. `dressingLanded` gets its skills and room from its caller; on a map that is `landing.ts`, which asks `suppressedHere`. `fight-followed.ts` reaches the fight only through `encounterTurns` (`run-readouts.ts`), whose fight asks `skillsHere` and `suppressedHere`.
- **No new cycle of imports** from `action-products.ts` -> `cooking.ts` -> `surroundings.ts` -> `skills.ts`; the invariant test `import-cycles` passes on the merge.
- **Reads by a map's name that remain** (search repeated over `src/browser` and `balance` for `suppressedOn`, `skillsOn`, `suppresses`, `ambientTemperature`, `mapCooling`, `powerOf`, `backpackCap`, `backpackRoom`, `MAPS[`):
  - before a run or at the restart, point 4: `game.ts` 216 and 224, `judging.ts`, `loop.ts` 103 and 115, `unusable-rules.ts`, `waited-things.ts`, `waiting-loop.ts`, `send-card.tsx`, `waiting-lines.ts`, `map-lines.ts`, `end-window.tsx`, `run-header.tsx`, `balance/engine.mjs`, and `couldEverMake`, `couldEverDo`, `couldEverExtract` in `understanding.ts`, whose only callers are `send-lines.ts` and `unusable-rules.ts`;
  - `fault-marks.ts` 95, only where no run goes on;
  - `loop.ts` 356 (`advanceLoopRun`), the list of rules of a loop's run, which the task's *Context* leaves as it is, because a journey has no loop.
  Main added no such read.
- No reserved choice, trust boundary, operation that cannot be undone, foundation entry or invariant test comes in with the merge.

## Declined to judge

Empty.

## Checks run

On the merge commit, 11 GB of memory free, tests in 2 processes:

- `npm run build`: passed, no error printed (11 s).
- `node --test --test-concurrency=2` on `tests/sim/`: action-products, camp-cooking-pick, carcass-discovery, dressing, surroundings, suppression, suppression-effects, suppression-reasons, strong-back, weapon-powers; `tests/view/`: chronicle-loot, gear-words: 130 passed, 0 failed.
- `node --test --test-concurrency=2` on `tests/sim/`: import-cycles, waited-things, waiting-loop, rule-faults-reference, furnace; `tests/view/`: clock, fight-clock, scene-memory-fight, scene-timeline-fight, item-badges: 203 passed, 0 failed.
- `npx eslint src/browser/sim src/browser/view`: exit 0.
- `npx prettier --check` on the files the merge brought: all formatted.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.

Not run: the full gate, which is CI's; the comparison of map runs before and after, which is the author's proof and not asked of this review. No walk in a browser: the merge alters no behaviour of the task that a user sees.

No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `src/browser/sim/understanding.ts`, `fault-marks.ts`, `loop.ts`: the passages around the remaining reads by a map's name, to see whether a going run reaches them.

## Working copies

None made. The empty directory `.runs\review-merge` was created and removed. The build wrote the ignored `dist/` of the worktree, the product's own output.

## Unread material

none

## Searches not found or unclear

none
