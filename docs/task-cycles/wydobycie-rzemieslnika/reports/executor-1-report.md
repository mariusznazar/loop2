# Executor report — slice 1 (two moves out of full files)

**Status:** done

**Commit:** `548a01d3` on `task/wydobycie-rzemieslnika`, on top of the base `51590dde`. One commit, no push, no review.

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/program.ts` | 2 | 60 |
| `src/browser/sim/mending.ts` | 65 | 5 |
| `src/browser/sim/landing.ts` | 1 | 2 |
| `src/browser/sim/understanding.ts` | 2 | 196 |
| `src/browser/sim/revealing-events.ts` (new) | 203 | 0 |
| `guidelines/coding-simulation-module.md` | 1 | 0 |

Line counts of the two full files: `program.ts` 1089 → 1031 lines; `understanding.ts` 1091 → 897 lines (total lines, not code lines; the size rule's count is what the size test checked).

## What moved

- `repairRefusal` and `repaired` moved whole from `program.ts` to `mending.ts`, with their doc comments. `repairRefusal` is now exported, since `program.ts` still calls it (its refusal check for „Napraw”). `repaired` is exported as before and `landing.ts` now imports it from `mending.ts`.
- `sameRevelation` and `happened` moved whole from `understanding.ts` to the new `src/browser/sim/revealing-events.ts`, with their private helpers `eventOf`, `tileHoldings`, `meetings`, `usedByARecipe`, `backpackIsFull` and `craftingsOfAny`, which stay private. Both moved functions are exported because `understanding.ts` calls them (`happened` from `discover`, `sameRevelation` from `newlyRevealed`). `discover` and `newlyRevealed` stay in `understanding.ts`.
- No re-export was added. Neither new home imports from the file it left: `mending.ts` imports the pieces, wear, gear, items, character and types modules; `revealing-events.ts` imports the balance, items, revelations, character, hex, run (type only) and types modules. No test imported a moved name, so no test import changed.
- Imports that the move left unused were removed in `program.ts` (`repairedPiece`, `repairedWear`) and `understanding.ts` (`BALANCE`, `backpackCap`, `backpackCount`, `sameHex`, `tileAt`, `TargetProperty`). The header comment of `mending.ts` was extended to name the repair and the gear import.
- The table of `guidelines/coding-simulation-module.md` lists `src/browser/sim/revealing-events.ts` as `copy`, between `resurrection.ts` and `rule-conditions.ts`.

## Checks

Run through the queue `python .runs/heavy/heavy.py -- <command>`, in the background; logs are in `.runs/executor-1/` of the worktree. Memory was 16.3 GB free at the start; at most two test processes at once.

- `npm test -- tests/sim/actions.test.mjs` — exit 0, 35 of 35 pass. Log: `.runs/executor-1/focused.log`.
- `npm test -- tests/sim/mending.test.mjs` — exit 0, 25 of 25 pass. Same log.
- `npm test -- tests/sim/discovery.test.mjs` — exit 0, 75 of 75 pass. Same log.
- `python -B -m unittest tests.quality.test_function_and_file_size` — exit 0, `Ran 2 tests … OK` (about 11 s). Log: `.runs/executor-1/size-test.log`. Both cases pass; no expected failure is reported.
- `npm run --silent typecheck` — exit 0. Log: `.runs/executor-1/lint.log`. Run after the commit's source edits, before the final import-line collapse in `mending.ts`.
- `npx eslint` on the five changed `.ts` files — exit 0. Same log.
- `npx prettier --check` on the five changed `.ts` files — exit 0, after the final edit.

Not run, by the handoff's instruction and not by my choice: no `progression` measurement (neither before nor after), no `.runs/move-proof/` copy. The orchestrator runs the full measurement on this commit. Not run: the full `npm test`, `foundation_check.py` and `check_instructions.py`, which are outside this slice's *Checks*; the cycle's pre-merge run covers them.

## Own-work check

- Requirement: a move with no change of behaviour; no moved name re-exported; the new file imports nothing from `program.ts`, `mending.ts`, or `understanding.ts`.
- Check: read the import blocks of the four changed source files and of the new file; grep for every moved name in `src`, `tests` and `guidelines`.
- Result: the import blocks meet the requirement; no `export {` or `export *` line was added; the only places that name the moved functions are their callers and the new file.
- Behaviour: the three focused test files and the size test pass. A pure move with no behaviour change is what the full measurement is for; the orchestrator runs it on this commit.
- Mutation testing: not run; the slice changes no behaviour, so there is no new assertion for it to test.

## Working copies

None made. The three log files named under *Checks* are kept in `.runs/executor-1/` of the worktree; they are not working copies. No worktree or clone was made.

## Reach beyond the dispatch

- `.the-way/task-cycle/change/SKILL.md` and `.the-way/task-cycle/change/slice.md` — the method of this stage, read whole.
- `guidelines/coding.md`, `guidelines/coding-simulation-module.md` and `guidelines/testing.md` — read whole, as the handoff names them.
- `.runs/heavy/heavy.py`, its first 40 lines — to learn the queue's usage.
- The plan `.runs/task-cycles/wydobycie-rzemieslnika/plan.md`: I read only its first 40 lines (the foundation-entries table header). My slice section came from the handoff, which quotes it word for word.
- Rules read because the git and script hooks showed them: `a note in the author's backlog` and `a note in the author's backlog`. I followed the git rule for the commit message and used explicit paths.

## Other places that state what changed

Search: the moved names `repairRefusal`, `repaired`, `sameRevelation`, `happened`, `eventOf`, `tileHoldings`, `meetings`, `usedByARecipe`, `backpackIsFull`, `craftingsOfAny` over tracked files (excluding `.the-way`), and the phrases naming the files that define them.

- Changed: `guidelines/coding-simulation-module.md` — the table row for the new file (listed in *Change*).
- Found and left as they are: no other file names the functions' location. Foundation decisions mention "revealing events" in general and do not name the file.
- Searched and found no test importing a moved name.

## Repeats of code taken over

None. The slice moves code and takes over no copy.

## Unread material

- `.claude/skills/loop2-balance/SKILL.md`, lines 460–529 ("The quick and the full measurement"): named by the handoff and not read, since I run no measurement.
- `foundations/decisions.md` D-425 (lines 919–936) and `foundations/part_map.md` (lines 37–53) and the balance sections 595–624 and 671–723: read.
- `plan.md`: as above, only its first 40 lines.

## Searches not found or unclear

None.
