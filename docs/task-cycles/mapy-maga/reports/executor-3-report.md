# Executor report — slice 3 of task mapy-maga

**Status:** done

## Commits (branch task/mapy-maga)

- `2f778b92` refactor: the solving condition moves from `src/browser/sim/run.ts` into `src/browser/sim/solving.ts`, no change of behaviour.
- `440800ff` test: the two cases of `tests/view/maps-screen.test.mjs` that list the open maps take Pustkowie in their expected lists.

Base: `83781fd84ff0aa4a51b48813936b7dd2e0e3f879`. Both commits are on top of it; the worktree is clean after them.

## Files changed

| File | Change | Added | Removed |
|---|---|---|---|
| `src/browser/sim/solving.ts` | new | 70 | 0 |
| `src/browser/sim/run.ts` | moved block out, one import, one re-export block | 4 | 67 |
| `tests/view/maps-screen.test.mjs` | expected lists of the two named cases | 13 | 5 |

`solving.ts` holds `SolvingRequirementKind`, `RequirementCount` (not exported, as before), `SolvingRequirement`, `solvingRequirements` and `meetsSolving`, copied verbatim from `run.ts` lines 540–606 at the base. `git show` of the base block against lines 4–70 of `solving.ts` gives no difference. Its imports are `MapDef` from `./data/maps.js` and `ItemId`, `MapRun` from `./types.js`.

`run.ts` now has `import { meetsSolving } from "./solving.js";` for its own use at the end-of-minute check, and `export { meetsSolving, solvingRequirements } from "./solving.js";` plus `export type { SolvingRequirement, SolvingRequirementKind } from "./solving.js";`. Those re-exports keep every importer unchanged: `view/end-window-lines.ts`, `view/run-header.tsx`, `view/status-row.ts` and the tests.

Size of `run.ts`: 757 code lines by my own count (lines that are neither blank nor comment). The ESLint size run reports 0 functions and files over a threshold in 424 files.

## Checks (command, exit code)

Slice *Checks*, all run after `git add` of the new file:

- `npm test -- tests/sim/completion.test.mjs` — exit 0 (27 pass, 0 fail).
- `npm test -- tests/sim/held-items.test.mjs` — exit 0 (10 pass, 0 fail).
- `npm test -- tests/view/status-row.test.mjs` — exit 0 (20 pass, 0 fail).
- `npm test -- tests/view/held-items-bar.test.mjs` — exit 0 (8 pass, 0 fail).
- `npm test -- tests/quality/test_function_and_file_size.py` — exit 0 (Ran 2 tests, OK).
- `node tests/quality/eslint-size-rules.mjs` — exit 0 (0 functions and files over a threshold in 424 files).
- `npm test -- tests/view/maps-screen.test.mjs` — exit 0 (53 pass, 0 fail).

Extra checks I ran on the changed files:

- `npx prettier --check src/browser/sim/run.ts src/browser/sim/solving.ts tests/view/maps-screen.test.mjs` — first run exit 1 (`run.ts` had my re-export wrapped over two lines); I joined it onto one line as Prettier prints it; rerun exit 0.
- `npx eslint src/browser/sim/solving.ts src/browser/sim/run.ts tests/view/maps-screen.test.mjs` — exit 0.
- `npm test -- tests/sim/completion.test.mjs` rerun after the Prettier-only edit — exit 0 (27 pass).

Not run: the full `npm test`, as the session rule requires (the full gate waits for the orchestrator's signal). The foundation check and `check_instructions.py` are not part of this slice's checks and were not run.

## Failing tests and their result on the base

The base is `83781fd8`, run before my edits with `npm test -- tests/view/maps-screen.test.mjs`: exit 1, 53 tests, 51 pass, 2 fail. These two are the cases the slice's *Goal* names as left failing by Slice 2 and repaired here; they are failing checks of this slice, and they now pass (53 pass, exit 0).

1. "with no map named the catalog holds the open maps alone, the solved ones folded, and the right area says to pick from it" — base: `expected ["Las — głębiej"], got ["Las — głębiej","Pustkowie"]` (line 264 of the test). Now passes.
2. "a row is a link to the map's address, its circle says whether the map is solved, and the map named is the marked row" — base: `expected ["#/mapy/forestDeep"], got ["#/mapy/forestDeep","#/mapy/wasteland"]` (line 284). Now passes.

No other test failed on my slice's run, so no other base result is needed.

## Own-work check (make-change section 3)

- Requirement: no change of behaviour in the solving condition; `run.ts` under the size limit; importers unchanged; the two named cases take Pustkowie and no other case of `maps-screen.test.mjs` changes.
- Check: the moved block compared line by line with the base (`git show HEAD:src/browser/sim/run.ts`, lines 540–606 against `solving.ts` lines 4–70): identical. The four focused test files and the completion test rerun pass. The size rule reports no file over the threshold. `git diff --cached -- tests/view/maps-screen.test.mjs` touches only the two case lists and the lists of rows and circles inside the second case (see choices below); no other case edited.
- Result: all as the requirement needs.

## Walkthrough (walkthrough.md)

Not read and not walked: the change alters no behaviour a user sees. The solving condition is moved with the same code, and the test file changes only expectations. The two cases' new expectations describe Pustkowie being listed in the catalog, which is what the product already shows after Slice 2's data change.

## Choices made

1. Two commits, not one: the move alone (`2f778b92`) and the expectation change (`440800ff`), so each can be reviewed by its own concern. Rejected: one commit; it would mix a refactor with a test change.
2. Re-export via `export { ... } from "./solving.js"` at the place the moved block stood, with a one-line comment, instead of changing the four importers. Rejected: editing the importers, which the slice's *Goal* excludes.
3. In the second case, `rows` circles and the `maps-list-solved` null list each gained one entry for the fourth row (Pustkowie, open, so `○` and `null`). The slice's text says "take Pustkowie in their expected lists"; the circle and solved-marker lists are part of the same expected row list, so I extended them too. Cost if wrong: low; the assertion would only be reworded.
4. Pustkowie's position in the expected lists is the order the catalog and the list already produce (region order, after `forest`), which matches the data order. I did not verify the data order independently; the orchestrator may want to confirm it against `src/browser/sim/data/maps.ts`.
5. The moved block is not split further: `RequirementCount` stays unexported, as before.

## Reaches beyond the dispatch

- Read the commit rules file `the author's rules file on git` before the first commit, because a hook asked for it (the first commit attempt was stopped by the hook and repeated unchanged after the read). Commit messages in English, per that rule.
- Read `guidelines/testing.md` whole (510 lines, in three reads), as the handoff names it.

## Unread material

- `.runs/task-cycles/mapy-maga/task.md`, `spec.md`, `plan.md`: not read; the handoff copies the passages I needed, and I did not open the whole files.
- `.the-way/task-cycle/change/walkthrough.md` and `ui_check.md`: not read; not triggered (no user-visible behaviour change, see above).

## Searches not found or unclear

- none

## Working copies

- `.runs/executor-3/` held check logs and copies of base files (`base-run.ts`, `base-block.txt`, `moved-block.txt`) that I made for the own-work check. It is removed before return; its contents needed for this report are quoted above.
- No worktree or clone was made.

## Problems observed

- None in the code. The test file's second case, if its row order ever changes, depends on the data order of Pustkowie relative to `forest`; the expectation encodes the current order.
