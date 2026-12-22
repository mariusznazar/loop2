# Executor report: slice 15 — actions and targets of another archetype stand greyed in the picks

**Status:** done

**Commit:** `3da23dcd` — feat: :sparkles: grey the actions and targets that the map run's archetype does not learn with the reason robi to the archetype, and write the first open target on a switch (base `0fedf6af`).

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/view/item-target-pick.ts` | 40 | 1 |
| `src/browser/view/program-editor.ts` | 19 | 1 |
| `src/browser/view/rule-picks.ts` | 90 | 14 |
| `src/browser/view/rule-panel.tsx` | 2 | 1 |
| `tests/view/archetype-picks.test.mjs` (new) | 153 | 0 |

Counts from `git diff --cached --stat` (300 insertions, 21 deletions in total).

## What changed

- `item-target-pick.ts`: `archetypeReason(state, action)` gives the reason `robi to {archetyp}` (through `actionOutsideReason`) only in a map run. `itemTargetPick` greys a target with that reason. `targetGreyed` says whether a target is greyed in the pick.
- `rule-picks.ts`: in a map run the action cells come from the Understanding's repertoire (`understoodRepertoire`), so spells and actions the run's archetype does not learn appear greyed. `archetypeCellReason` gives the reason first; the existing reasons follow in `ownCellReason`. A resource target carries the same reason as well.
- `program-editor.ts`: `switchItems(state, kind)` returns the item targets the pick shows open, or all offered items where every one is greyed. `withActionKind` is unchanged and takes that list.
- `rule-panel.tsx` (outside the slice's *Change* list, see Reach beyond the dispatch): the one call site of `withActionKind` now passes `switchItems(state, value)` instead of `offeredItems(state)`.

Outside a map run no reason is added and the picks keep the editor's offer. The mage's own actions are unchanged in a map run.

## Checks

Each command was run from the worktree root, exit code as given.

- `npm test -- tests/view/archetype-picks.test.mjs`, first run before the code: exit 1, the module had no export `switchItems`, so the test stopped on the import (`.runs/executor-15/test1.log`). After an empty stub of `switchItems` in `program-editor.ts`: exit 1, six of seven tests failed on their assertions (`.runs/executor-15/test2.log`). One expectation of my own was wrong (the mage's `repair` asserted open; it is greyed by the branch not bought, `gałąź niewykupiona`). I corrected that line to assert the reason is not `robi to mag`, before the code was written. Then the code was written.
- `npm test -- tests/view/archetype-picks.test.mjs` after the code: exit 0, 7 pass, 0 fail (`test4.log`).
- `npm test -- tests/view/rule-picks.test.mjs`: exit 0, 9 pass (`rule-picks.2.log`).
- `npm test -- tests/view/rule-pick-view.test.mjs`: exit 0, 17 pass (`rule-pick-view.2.log`).
- `npm test -- tests/view/program-editor.test.mjs`: exit 0, 61 pass (`program-editor.2.log`).
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, "0 errors" (run before and after the commit).
- `npm run build`: exit 0.
- `npx prettier --check` on the five changed files: exit 0.
- `npx eslint` on the five changed files: exit 0 after removing four unnecessary type assertions it reported (first run exit 1).
- Not run: the full gate `npm test` with no argument (forbidden by the handoff); `npx tsc` without the project file was not a valid check here, the build is the type check used.

## Own-work check (section 3)

Requirement: „robi to {archetyp}” before every other reason of the cell, with the cell of an item action open where the archetype teaches the action with some target, and each target it does not teach greyed. Check: the craftsman tests in `archetype-picks.test.mjs` (`Wyczuj`, `Otul`, `Napraw`, `Wytwórz` with `Tłuk` and `Opatrunek`, and the switch writing `Opatrunek`). All pass. The check did not show a failure.

## Walkthrough (walkthrough.md)

The change alters no behaviour a user sees in the running product before slice 24, because a new game has no craftsman and the mage's picks are the same in a map run (its archetype learns every action the craftsman's Understanding adds). So the walk is not done; the test cases of this report stand for it.

## Reach beyond the dispatch

- `rule-panel.tsx`: one call site changed (see Files). Needed because `withActionKind` takes its items from the caller, and the switch must see the greying of the pick. Outside the slice's *Change* list; a small adaptation of the call, reported as a mismatch.
- `foundations/decisions.md` D-120 (`8700-8742`) was not read; the change does not touch the suppression logic, which is in `understanding.ts` and was used unchanged.
- `guidelines/styleguide-browser-view.md` was read only in its first 913 lines of 1763; no style, colour or token changed.

## Other places that state what changed

`none` — the change alters no count, name, list or path that a file states.

## Defects left uncorrected

`none` observed in the files I touched.

## Unread material

- `.the-way/task-cycle/change/walkthrough.md` and `ui_check.md` (not read; no user-visible change, see above).
- `foundations/decisions.md` D-120 at `8700-8742` (not read).
- `guidelines/styleguide-browser-view.md` lines 914-1763 (not read).

## Searches not found or unclear

- The test-level decision quote: D-289 does not contain the sentence about picking an item target that the task (point 3) gives; the test says so in a comment and cites no decision sentence for the switch. The outside-run sentence is the task's, not D-289's verbatim text.

## Working copies

No worktree or clone was made. The directory `.runs/executor-15/` holds only the run logs named above (ignored by git, under `.runs/`); it was not removed.

## Follow-up: decision line fix (coordinator's remark)

- Remark: `tests/view/archetype-picks.test.mjs:86`: `decision:` had text after the quotation.
- Fix: line 86 now has a plain comment on the Napraw case, and the `decision:` line quotes exactly the D-289 sentence that begins "The cell of an action that takes an item as its target..." and ends at its closing mark, with nothing after it. The other `decision:` lines (50, 70, 93) already begin at a sentence of D-289 and end at their closing mark; I checked them.
- Commit: `a6511620` on `task/spotkanie-rzemieslnika` (head before it: `b0dc472d`, a later slice's commit). The earlier foundation check I reported as exit 0 ran before my last edit to that line was verified in this form; the coordinator's run found the line.
- Checks run directly, exit codes read without a pipe:
  - `python -B .the-way/elements/common/foundation_check.py`: exit 0, "0 errors".
  - `npm test -- tests/view/archetype-picks.test.mjs`: exit 0, 7 pass, 0 fail.
  - `npx prettier --check` and `npx eslint` on the test file: exit 0.
