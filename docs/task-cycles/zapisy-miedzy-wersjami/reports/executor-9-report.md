# Executor report — slice 9: a gone part in the open editing of a rule

**Status:** done

## Commits

- `29172095` feat: edit a gone part of a rule in the rule panel (branch `task/zapisy-miedzy-wersjami`, not pushed)

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/view/condition-field.tsx` | 27 | 15 |
| `src/browser/view/rule-panel.tsx` | 13 | 6 |
| `src/browser/view/rule-pick.tsx` | 25 | 12 |
| `tests/view/gone-part-editing.test.mjs` (new) | 252 | 0 |

`src/browser/sim/types.ts` was widened for one experiment and restored with `git checkout --`; it is not in the commit.

## What the slice does

- `condition-field.tsx`: a gone part counts as a row of the field (`isRow`), so `rowAt`, `firstRow`, and the path helpers accept it. A gone condition's line shows its marked text (`rowText`, from `goneWords`) and keeps the row menu, including the menu label. No number, target, or description is drawn for it.
- `rule-pick.tsx`: `ActionRow` shows the marked text on the button and draws no icon, time, or description for a gone action. `NumberRow` draws nothing for a gone condition. `ConditionPickView`, `ActionPickView` and `cellDescriptions` take the union type. The pick itself comes from slice 8 (`conditionPickGroups` and `actionPickGroups` show the first group with no cell chosen).
- `rule-panel.tsx`: `RuleTarget` takes the union type. `changedProgram` returns null for a target edit on a gone condition, and does not call `namesItem` on a gone action. `RulePanelView` is not touched, so its 193-line count is unchanged.
- A choice of a cell goes through the slice-8 edits (`withConditionKind`, `withActionKind`), which replace the gone part.

## Checks

Run on the final commit's tree, each once, one at a time.

| Check | Command | Exit | Result |
|---|---|---|---|
| Format | `npx prettier --check` on the four files | 0 | all formatted |
| Lint | `npx eslint` on the four files | 0 | clean |
| Typecheck | `npm run typecheck` | 0 | clean |
| New tests | `npm test -- tests/view/gone-part-editing.test.mjs` | 0 | 7 pass, 0 fail |
| Rule pick view | `npm test -- tests/view/rule-pick-view.test.mjs` | 0 | 17 pass |
| Rule editor | `npm test -- tests/view/rule-editor.test.mjs` | 0 | 51 pass |
| Condition window | `npm test -- tests/view/condition-window.test.mjs` | 0 | 23 pass |
| Size | `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 pass |

Test-first, on the base: the new test file was run against the base sources of the three view files (`git show HEAD:` copies in place, then restored from a backup and confirmed by `git diff --stat`). `npm test -- tests/view/gone-part-editing.test.mjs` exited 1 with 6 of 7 failing. The failures are TypeErrors from the base code reading a gone part's missing `kind` (`Cannot read properties of undefined (reading 'itemTargets')` and `(reading '0')`), not clean assertion failures. The seventh test (the gone part in a list stays one line with a menu) passes on the base, so it guards existing behaviour. The base output is kept at `.runs/task-cycles/zapisy-miedzy-wersjami/reports/executor-9-base-run.txt`.

Widened-types experiment (the slice's *Checks* item): `src/browser/sim/types.ts` was changed to add `GonePart` to `JoinedCondition`, `Action | GonePart` to `ProgramRule.action`, and `(TripEntry | GoneEntry)[]` to both `TripPlan` lists. `npm run typecheck` then reported 25 errors, all in `src/browser/view/trip-plan.tsx`, and none in the four files of this slice's *Change*. The edit was reverted before the commit.

Not run: the whole gate (`npm test` with no file) and any full `progression` measurement, by the handoff's rule. The foundation check was not run; the slice's *Checks* do not name it. The `decision: D-547` line in the test was not checked against the decision text by that check.

## Own-work check

- Requirement: a gone action or condition shows its marked text and no number, target, or description; the marked text is never a choice of another field; a choice replaces the gone part; a gone part in a list stays one line with its menu.
- Check: the seven tests in `gone-part-editing.test.mjs`. They read the rendered panel on jsdom and assert the button text, the absence of time, description, number and target, the six groups with none chosen, the absence of the marked text in every cell name, and the committed program after a choice.
- Showed: all seven pass on the final tree, and six fail on the base.

## Reaches beyond the dispatch

- Read `src/browser/view/rule-picks.ts` only through the slice-8 diff and its head, not whole, to see how the picks handle gone parts. The handoff did not name this file.
- Read `guidelines/styleguide-browser-view.md` lines 1–905 of 1765. The handoff names it whole. See Unread material.
- Searched `rule-sentence.ts`, `rule-row.tsx`, `item-target-pick.ts`, and `types.ts` with grep, not whole reads, to confirm the gone handling they already have.

## Other places that state what changed

none. The change alters no count, name, list, or path that a file states.

## Working copies

- `.runs/executor-9/` (a `mine/` backup of the three view files, and the run outputs). Its contents stood as: backup copies of my edits and run output files. It was removed with `rm -rf` by its full path, and `ls` confirmed it gone.
- The probe output is kept at `.runs/task-cycles/zapisy-miedzy-wersjami/reports/executor-9-base-run.txt`.
- No worktree or clone was made.

## Unread material

- `guidelines/styleguide-browser-view.md` lines 906–1765 (about half the file). The sections on the screen layouts and the Mapy and Programy screens were not read, since this slice changes no stylesheet and no screen layout.
- `src/browser/view/rule-picks.ts`: read only its head and the slice-8 diff, not the rest of the file.
- Foundation entries: D-491 and D-547 read in full (`foundations/decisions.md:9640-9690`); glossary `element that does not work in this version` read in full.

## Searches not found or unclear

- None of the handoff's named passages was missing. `spec.md:78` and `task.md:37-41` read as given.

## Choices made

- A gone action shows no icon. It has no kind to name an icon from. The cost if wrong: an empty gap at the left of the row, a one-line change in `ActionRow`.
- `isRow` lives in `condition-field.tsx`, not in `gone-parts.ts`, because `gone-parts.ts` is not in this slice's *Change*. The cost if wrong: a second copy of the same test later; none today.
- The label of the row menu uses `rowText(row)` for a gone condition, so the menu's label reads the marked text too.
- The test file's comment cites `decision: D-547` with the sentence "its place always reads „nie działa w tej wersji: {name}”", the sentence as it stands in `foundations/decisions.md`.

## Problems observed

- None in the foundation or the handoff. The `src/browser/AGENTS.md` and guideline reads matched what the code does.
- Slice 8's `actionPickGroups` and `conditionPickGroups` take the first group as shown for a gone part. That matches the spec and the tests.
