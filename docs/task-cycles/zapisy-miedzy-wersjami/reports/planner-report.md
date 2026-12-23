# Planner's report — zapisy-miedzy-wersjami

Status: done with concerns

- Plan: `.runs/task-cycles/zapisy-miedzy-wersjami/plan.md`, 33 slices, 43 rows of *Foundation entries*.
- Size report: `.runs/task-cycles/zapisy-miedzy-wersjami/plan-size.md`. Every slice fits; eight fit by the ranges of one large file each (Slices 2, 7, 11, 19, 22, 26, 27, 29), so their agents must not read that file whole.

## Checks

- `slice_size.py` on the final plan: every slice fits, exit 0.
- A script of mine on the plan: every named path exists or is made by a slice, every line range lies inside its file, two slices that change one file depend on one another, and each row of *Foundation entries* and the slices that name it agree. No finding left.
- `handoff_rows_check.py` on the slices read as one handoff: no warning of a row that does not exist. This ran before the last renumbering of the rows; my own script ran after it.
- No test of the product was run, as the handoff says.

## Concerns

1. **The branch must not be merged in part.** The pull goes out in Slices 1 to 3 and the restore comes in with Slice 31. Between them nobody can use the previous save.
2. **A checkbox is a new shared control.** The task asks for fields of choice and no shared control is one. The plan adds it to the list of shared controls in D-44, which the spec already changes, though for the names of the two controls only. The other way is the switch of a setting that exists, `ReactSwitch`; then Slice 27 goes and Slice 28 uses the switch.
3. **The foundation check is not clean in the middle of the plan.** The entries are written before the code, and tests quote D-401, D-402 and the withdrawn invariant until their slices rewrite them. Each slice checks its own files; only Slice 33 asks for no report at all. The plan says how the agent of the entries treats the quoted lines.
4. **Three functions stay near the limit of D-425**: `TripPlanView`, `RulePanelView` and `createGameSaver`. The estimates are under *Choices*. `src/server/database.ts` stands at 799 counted lines of 800 by my own count, which is an upper bound.
5. **The spec expected places in `balance/` for a gone part.** I found none that reads a saved game, so no slice changes it.
6. **The view slices are near the limit of size**, up to about 145 000 estimated tokens, most of it the styleguide and the guidelines of tests and of the browser module.
7. **The test of the fields (Slice 19) may find a fault of the reader.** Its agent then returns `questions`, and the fix goes to the file of Slice 12, 16, 17 or 18.
8. **Slice 3 hands on a list**: the cases of the removed reader's test that the new reader must have too. The orchestrator gives it to Slices 12 and 18.

## Guidelines missing or uncertain

- The styleguide has no rule for a checkbox; Slice 27 adds it.
- `guidelines/testing.md` names no kind of test for a register of former identifiers or for a test that every field is carried; Slice 32 names both.

## Relation to the styleguide's example order

The example goes environment, values, one screen, its states. The environment and the values stand already. The view slices go by part of the program's screen, each with its states, and the one new control comes before the window that uses it.

## Reaches beyond the dispatch

- `guidelines/coding-http-application.md`, `guidelines/coding-database-access.md` — the slice of the server.
- `tests/quality/eslint-size-rules.mjs`, `tests/quality/test_function_and_file_size.py` — how D-425 counts.
- `tests/quality/test_mutation_test_selection.py`, `stryker.config.json` — which slices must change the list of tests.
- `.the-way/task-cycle/skill/foundation_step.md`, `.the-way/task-cycle/slice_size.py`, `.the-way/task-cycle/handoff_rows_check.py`, `.the-way/task-cycle/remarks_check.py`, the header of `.the-way/elements/common/foundation_check.py`, `.the-way/product-guidelines/reading.md`, `planning.md` lines 40–90 — the forms the plan has to meet.
- `foundations/decisions.md` D-501 — the list of shared controls.
- `.claude/skills/loop2-deploy/SKILL.md` and `.claude/skills/loop2-play/SKILL.md`, by search and headings.

## Working copies

- `.runs/planner`: my scripts and, in `ts/`, a copy of `src` and the TypeScript configuration with three types widened, on which `tsc --noEmit` named the 14 files that must learn of a gone part. Removed before I returned.

**Unread material:**

- `guidelines/styleguide-browser-view.md`: only the parts on roles, controls, dialogs, the program panel, the screen Programy and the list of accounts.
- `foundations/glossary.md`: only the entries the change names or uses.
- The large test files (`tests/http.test.mjs`, `tests/account-storage.test.mjs`, `tests/sim/saved-game.test.mjs`, `tests/view/shared-controls.test.mjs`, `tests/view/previous-save.test.mjs`): test names and single ranges.

**Searches not found or unclear:**

- A shared checkbox control in the code, in D-44, in D-501 and in the styleguide: there is none.
- Unclear in the plan's method: how a slice's foundation check should read while entries written before the code leave quoted lines of tests out of date. The plan settles it as concern 3 says.

## Open questions

None that stops the work. If the switch of a setting is preferred to a new checkbox, say so before the foundation entries are written. I propose the checkbox, because the switch means a setting that is on.
