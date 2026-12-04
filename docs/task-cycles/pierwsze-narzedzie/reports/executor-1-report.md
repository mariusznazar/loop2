# Executor report: slice 1 of task pierwsze-narzedzie

**Status:** done

**Commit:** `35b1f2f8` on branch `task/pierwsze-narzedzie` (on top of `bc59f867`, the head the slice started from).

## Goal and change

The end of a gathering (`finishGathering`) and its type (`Gathering`) moved from `src/browser/sim/run.ts` into the new module `src/browser/sim/gathering.ts`. `run.ts` imports `finishGathering` from there. The function body is unchanged: I diffed the cut block against the new module, and the only differences are the added `export` keywords, the new import header and one trailing blank line.

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/gathering.ts` (new) | 66 | 0 |
| `src/browser/sim/run.ts` | 1 | 60 |
| `guidelines/coding-simulation-module.md` | 1 | 0 |

- `run.ts` is now 877 lines in total (was 936). I did not measure its count of code lines without comments and blank lines, so I cannot state its exact figure against the 800 threshold of D-425.
- In `run.ts` I removed the imports that only the moved block used: `backpackCap`, `backpackCount`, `PATROL_LIMIT` and `ResourceId`. The `Gathering` type is used only inside the moved block, so `run.ts` does not import it. That is an adaptation of the plan, which said `run.ts` imports both names. It has no effect on behaviour.
- `gathering.ts` imports only modules of the simulation (`character`, `data/balance`, `data/skills`, `hex`, `random`, `skills`, `types`), as the isolation invariant requires.
- `guidelines/coding-simulation-module.md` gets the row `src/browser/sim/gathering.ts | copy | —`, placed between `combat.ts` and `gear.ts` in the table *Files of this kind*. Prettier was applied to `gathering.ts` after it was written, and `prettier --check` passes on both TypeScript files.

## Checks run (each command alone, exit code)

- `npm test -- tests/sim/gather.test.mjs`: exit 0, 16 of 16 pass.
- `npm test -- tests/sim/flow.test.mjs`: exit 0, 12 of 12 pass.
- `npm test -- tests/quality/test_function_and_file_size.py`: exit 0, 2 tests OK. I did not check which of the two is the expected-failure test of D-425.
- `npm test -- tests/invariants/test_simulation_isolation.py`: exit 0, 5 tests OK.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1 with 17 errors. They are the same 17 quotation errors as at the base (in `tests/sim/data`, `pieces`, `saved-game-pieces`, `gear-wear`, `gear-combat-wear`, `pressure`, `skills`), none about the new file. Those tests belong to slices 2, 4, 7 and 8, so they are not this slice's failures.
- `npx prettier --check src/browser/sim/run.ts src/browser/sim/gathering.ts`: exit 0 after the one formatting fix to `gathering.ts`.

Not run: the full suite `npm test` (excluded by the handoff). No test was written or changed: this is a move with no behaviour change, covered by the existing `gather` and `flow` tests. No invariant test was broken, and no failing test was seen on the base.

## Own-work check

- Requirement: the game's behaviour does not change; the slice only moves code (plan, slice 1 *Goal*).
- Check: the diff of the cut block against the new module (only `export`, the header and a blank line differ), plus the `gather` and `flow` tests, which cover the gathering behaviour, and the isolation invariant. They all pass.
- Result: as above.

## Walkthrough

This slice alters no behaviour a user sees: it moves code without changing it, so there is no walkthrough.

## Choices

- The function and the type moved to `gathering.ts` before the tool's work is added, rather than adding to `run.ts` (plan Choice 1). Way rejected: adding to `run.ts`, which is near the 800 threshold of D-425. Cost if wrong: one more file, cheap to undo.
- `run.ts` does not import the `Gathering` type, because it does not use it. Way rejected: importing it anyway, which would leave an unused import. Cost if wrong: none found; the check lists pass.

## Other places that state what changed

- Search: `finishGathering` and `sim/run.ts` across the repository, excluding `.the-way`, `node_modules`, `.runs` and `.git`.
- Found: `guidelines/coding-simulation-module.md` (the table row I added, which is part of my *Change*). The build output `dist/browser/sim/run.js` and `dist/browser/sim/gathering.js` is generated and not tracked.
- Changed outside my *Change*: none.

## Unread material

- `task.md`: not read. The handoff's section *Passages of the task* is empty, and the slice's plan gives no passage of the task that I needed.
- The foundation and guideline passages named by the handoff were read in the ranges it gives, the files marked whole whole: `guidelines/coding.md`, `guidelines/testing.md` (read in three parts, since the first read was cut at 180 lines), `src/browser/AGENTS.md`, `guidelines/coding-simulation-module.md`, `tests/sim/gather.test.mjs`, and the ranges of D-425, D-66, the invariants `function-and-file-size` and `simulation-inputs`, and the part `simulation` in `foundations/part_map.md`.

## Reaches beyond the dispatch

- Read `.the-way/task-cycle/change/slice.md` whole, as the method's table of reading names it for a slice.
- Read `a private note of the author` before the commit, as the user's instructions require. A hook also showed `a private note of the author`, which I did not apply to any script; I wrote no script in this slice.

## Working copies

- My directory `.runs/executor-1/` held the cut-block copy `moved-block.ts` and the check logs. I removed the directory after writing this report. No worktree or clone was made.

## Searches not found or unclear

- none

## Problems observed

- none in this slice
