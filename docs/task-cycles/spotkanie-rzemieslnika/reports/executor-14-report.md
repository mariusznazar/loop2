# Executor report, slice 14: the editor's offer of every known archetype, and „robi to {archetyp}”

**Status:** done

**Commit:** `0fedf6af` on `task/spotkanie-rzemieslnika` (base `785f4e96`). Not pushed.

**One-line check result:** all slice checks green (archetype-reason 5/5, action-targets, repertoire, program-editor, content-identifiers, function-and-file-size 2/2, `foundation_check.py` 0 errors, `npm run build` exit 0, prettier and eslint on the changed files exit 0); the full gate was not run, as the handoff limits.

## Files changed

| File | Change (git stat of the commit) |
|---|---|
| `src/browser/sim/understanding.ts` | 176 lines changed (the new reason logic, the offer and the reach) |
| `src/browser/sim/program.ts` | 20 lines changed (`JudgeOptions.reach` takes `Reach`; `judgeRule` passes it) |
| `src/browser/sim/run-readouts.ts` | 7 lines changed (`ruleSigns` passes `reachOf(state)`) |
| `tests/sim/archetype-reason.test.mjs` | new, 160 lines |
| `tests/sim/action-targets.test.mjs` | 13 lines changed (call sites only, see below) |
| `tests/sim/spells-actions.test.mjs` | 13 lines changed (call sites only) |
| `tests/sim/gear-wear.test.mjs` | 11 lines changed (call sites only) |

Total: 7 files, 344 insertions, 56 deletions.

## What the change does

- **Offer outside a map run** (`editorRepertoire`): the predispositions of every archetype the Understanding holds, taken together, no branch bought. In a map run it is still the map run's character's archetype, less the suppressed skills.
- **Reach** (`Reach`, `reachOf`): three lists. `repertoire` is the editor's offer, `known` is what the Understanding knows through every archetype it holds with all branches bought (`understoodRepertoire`), `taught` is what the map run's character's archetype teaches with all branches bought (`knownRepertoire`, unchanged name and meaning).
- **Reason order** for a rule or an action outside the repertoire (`outsideReason`, `actionReason`): „jeszcze nieodkryte: {name}” first (judged against `known`), then „robi to {word}” where the rule is known but `taught` lacks the action, then „gałąź niewykupiona”, then „wygaszone na tej mapie”. The word is `ARCHETYPES[id].word` of the first archetype in the data order that the Understanding holds and that teaches the action. A suppressed action with no target is judged by `suppressedActionOn`, with a target by `suppressedPair`.
- **Cell-level answer for slice 15** (`actionOutsideReason(state, action)`): the same reason for an action with a target and for an action with no target, where the no-target case is judged over every target of the kind through `actionInRepertoire`. Returns null where the cell lies inside.

## Checks

- `npm test -- tests/sim/archetype-reason.test.mjs`, written first.
  - Run 1, before any code: exit 1, `SyntaxError: ... does not provide an export named 'actionOutsideReason'`. That is a missing module export, not an assertion.
  - Run 2, with a stub returning null: exit 1 on assertions. `craftsman alone includes gust` returned true (`actual: true, expected: false`); craftsman's `gust` reason was `jeszcze nieodkryte: Podmuch` against expected `robi to mag`; `actionOutsideReason` returned null against `robi to mag`.
  - Final run after the implementation: exit 0, 5 tests pass.
- `npm test -- tests/sim/action-targets.test.mjs`: exit 0.
- `npm test -- tests/sim/repertoire.test.mjs`: exit 0.
- `npm test -- tests/view/program-editor.test.mjs`: exit 0.
- `npm test -- tests/sim/content-identifiers.test.mjs`: exit 0.
- `npm test -- tests/quality/test_function_and_file_size.py`: exit 0 (2 tests OK).
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors (run before and after `git add`).
- `npm run build`: exit 0.
- `npx prettier --check` and `npx eslint` on the 7 changed files: exit 0.
- Also run, all exit 0: `tests/sim/spells-actions.test.mjs`, `tests/sim/gear-wear.test.mjs`, `tests/sim/rule-signs.test.mjs`, `tests/sim/suppression.test.mjs`, `tests/sim/suppression-reasons.test.mjs`, `tests/sim/skills.test.mjs`.
- Not run: the full gate (`npm test` with no argument), per the handoff; the full `progression` measurement, per the handoff; mutation testing (the reviewer runs StrykerJS on the simulation files, per the testing guidelines).

Before my change, `action-targets`, `spells-actions` and `gear-wear` failed with a `TypeError` at the old call site (the signature changed); after the call sites were rewrapped they pass. The failing-then-passing runs are in `.runs/executor-14/` (`red1.txt`, `red2.txt`, `green1.txt`, the `run-*.txt` and `final-*.txt` files).

## Own-work check (section 3)

- Requirement: slice 14's „robi to” sits between „jeszcze nieodkryte” and „gałąź niewykupiona”, with the archetype word from the data, and the offer outside a run is the union.
- Check: the new test's craftsman-run assertions for the order, and the function-level assertions for a target and for no target. The craftsman's „Wytwórz — bandage” (taught by the craftsman's tending) gives null, and „Wytwórz” with no target gives null, because the craftsman learns it with firewood.
- Showed: the reason and its place among the four were as specified after implementation.

## Changed test calls (not expectations)

`action-targets`, `spells-actions` and `gear-wear` called `outsideReason(repertoire, known, rule)`. That signature is now `outsideReason(reach, rule)`, so each call was wrapped in a local `sameReach(repertoire)` helper (`{ repertoire, known: repertoire, taught: repertoire }`) defined in each of the three files. Every expected value is unchanged. This is a signature change, not a behaviour change.

## Choices

- Kept the name `knownRepertoire` for the character's archetype knowledge (now the `taught` list), rather than renaming it. Renaming would have touched `src/browser/view/rule-picks.ts`, which is slice 15's file. Rejected: renaming now, since it adds a view change to this slice.
- Added `understoodRepertoire` for the all-archetypes knowledge, used only in the reason logic; the editor's offer uses `editorRepertoire`.
- The no-target judgement for a cell uses `actionInRepertoire` on the kind, which is true where any of its targets is open. That matches the task's rule that a cell with a target greys only when no pair of its kind is taught.
- The fallback at the end of `actionReason` keeps the old „jeszcze nieodkryte” answer; I judge that path unreachable, since the repertoire, `known` and `taught` agree on every other branch.

## Walkthrough (walkthrough.md)

Not read. The change alters what the editor offers outside a map run only where the Understanding holds the craftsman, and the handoff says a new game has no craftsman and no control makes one, so the running product shows no change before slice 24. The in-run reason for the mage's actions is unchanged.

## Reaches beyond the dispatch

- Read the seven decision ranges of the handoff, whole, and `src/browser/sim/data/archetypes.ts`, `tests/sim/understanding-fixture.mjs`, `guidelines/testing.md`, `guidelines/coding.md`, `guidelines/coding-simulation-module.md`, `src/browser/AGENTS.md` in full.
- Did not read `task.md`; the handoff gave the quoted passages word for word.

## Working copies

No worktree or clone was made. The only files I wrote outside the sources and tests are my check logs in `.runs/executor-14/` (ignored `.runs/`). They are kept as the evidence for the runs above and are not working copies.

## Mistake to know about

One of my edits (the `undiscoveredPart` split) first went to the main checkout path `src/browser/sim/understanding.ts`, not to the worktree path. I checked the main checkout's diff, found only that one edit, and reverted the file there with `git checkout`. The main checkout's copy of that file is at HEAD again. Every later edit went to the worktree path. Nothing else in the main checkout was touched.

## Other places that state what changed

- Search: `outsideReason` (its call sites: `src/browser/sim/program.ts`, and the three test files above), `knownRepertoire` (`src/browser/view/rule-picks.ts`, `src/browser/sim/run-readouts.ts`), `editorRepertoire` (`src/browser/view/program-editor.ts`, `src/browser/view/item-target-pick.ts`, `src/browser/view/rule-picks.ts`).
- Changed: the call sites above, and the doc comments of `editorRepertoire`, `knownRepertoire`, `outsideReason` and `JudgeOptions.reach`, which now name `reachOf`. No foundation entry, guideline or part file states the old offer; the D-196 text already says what this change makes true.
- Named, not changed: `src/browser/view/rule-picks.ts` `actionCells` still judges cells by `knownRepertoire` and `editorRepertoire`, and will show the new offer outside a run; its reason wiring is slice 15's.

## Unread material

- The task passages and decisions were read through the handoff ranges. `foundations/decisions.md` D-196, D-310, D-120, D-119, D-126, D-308 and D-527 were read at their current ranges.

## Searches not found or unclear

- none

## Defects left uncorrected

- none observed in the touched code.
