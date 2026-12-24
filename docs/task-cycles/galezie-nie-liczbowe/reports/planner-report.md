# Report — planner

Status: done with concerns

- Plan: `.runs/task-cycles/galezie-nie-liczbowe/plan.md`, 25 slices, one after another; 30 rows of foundation entries, written before Slice 1.
- Final size report: `.runs/task-cycles/galezie-nie-liczbowe/plan-size.md`. Every slice fits; Slice 2 by ranges of `tests/sim/carried-documents.mjs`, Slice 23 by ranges of `tests/sim/saved-game.test.mjs`. The largest are Slice 7 (143,692) and Slice 8 (141,004). Files a slice makes itself, and `branch-actions.ts` and `branches-without-number.ts` for the slices after the one that makes them, are not on the disk, so the script counts nothing for them; each adds a few thousand tokens. Measure again before the dispatch of Slices 7 and 8.

## Concerns

1. `guidelines/testing.md` (about 75,500 tokens) and `guidelines/styleguide-browser-view.md` (about 87,700) are named by ranges, not whole: together they pass the limit alone. A slice may miss a rule of a part left out; the reviewer should read them whole.
2. From Slice 4 the tests that list content by hand are red. Slices 13, 17 to 23 and 25 repair them. A fault could hide behind such a red, so each feature slice has a test file of its own.
3. Which hand lists go red was found by reading, not by a run. Slice 25 therefore runs `tests/sim/` and `tests/view/` once in batches with two processes. This is not the gate, but it is wider than „focused tests of what you change”.
4. `program.ts` and `understanding.ts` come close to 800 lines of code (estimates about 780 and 765). The parallel task of enchanting, merged next, has little room there.
5. D-144 has 13 binding words left for this task and enchanting together; the pointer to D-774 may have to stand in its *Relations* alone. D-416 is not changed.
6. The worktree holds no `node_modules` of its own; the build was not run, so whether it finds the one of the main checkout above it is not checked.

## Order against the example of the styleguide

The example „Plan of a user-interface change” goes from the library to values, one screen and its states. Here no token and no shared control changes, so the order is: data and rules of the simulation, icons, then the scene, the paragraphs and the pick, each with its states and its walk.

## Guidelines missing or uncertain

None missing. `guidelines/coding-content-data.md` and `guidelines/coding-simulation-module.md` list the files of their kind by name, so Slices 1 and 25 add the new files.

## Reach beyond the dispatch

- Read, without a change, the plan, the size report and the report of the planner of another cycle in `../skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/`, as a pattern of the same kind of task.
- The five new kinds of action, the condition, the seven branches and the new files got their identifiers in the plan, since saved games keep them and several slices name them.

## Working copies

None: no worktree, clone or screenshot. The working files `.runs/planner/ranges.txt` and `.runs/planner/gen.py` were removed; `.runs/planner/decisions-index.md`, given with the handoff, stays.

## Checks

Run: the size check, exit code 0. Not run: build, tests, foundation check, `progression`; nothing of the repository changed.

**Unread material:** `guidelines/testing.md`, the rows of the trust boundaries that no file of the task touches; `guidelines/styleguide-browser-view.md` outside the ranges the plan names; `src/browser/view/scene-memory.ts`, `src/browser/sim/game.ts`, `src/browser/sim/data/scene.ts`; most test files that Slices 17 to 22 change, seen by the titles of their tests alone; the pages of the five icons on game-icons.net; the document of the foundation review that the task names, which lies in private notes.

**Searches not found or unclear:** no open design choice was found. Not settled by reading: whether the full document of version 29 in the fixture already has a mage with bought ranks in the seven trees and practice past a new threshold; Slice 2 writes it in where it does not.

## Open questions

1. May Slice 25 run all test files of `tests/sim/` and `tests/view/` once, in batches? Proposed answer: yes, since otherwise a list nobody named is first found by CI. If no, strike the batch run from its *Checks* and *Goal*.
2. Where do the 3 sticks of „Rozbierz” stand? Proposed answer, taken in the plan: in the row of the action.
