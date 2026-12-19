# Executor report — slice 28, "No re-export and no dead code in the editor"

**Status:** `done with concerns`

**Commits:** `fcbfb6e9` — `refactor: :recycle: move the pick functions of the editor into rule-picks.ts over the groups of the conditions, and drop the re-exports, the functions without a caller and the sections of the conditions`. 11 files, 257 lines added, 475 removed.

**Check result (one line):** all focused checks and the pick view tests pass; the seven tests the plan names as failing until Slices 29 and 30 fail as announced, each on a missing export; the foundation check lists 38 errors, none in a file this slice changes.

## Questions and answers

The coordinator answered my four questions from the first report. Their answers, as given:

1. Widen the Change to `src/browser/view/rule-picks.ts` and `src/browser/view/rule-pick.tsx`: move the picks onto `CONDITION_GROUPS` with the same output, then remove the pick functions from `program-editor.ts` and `section` / `CONDITION_SECTIONS` from the data. **(a) — done.**
2. Add `src/browser/view/rule-row.tsx` and `src/browser/view/rule-panel.tsx` (import lines only). **Yes — done.**
3. Remove `ruleFields` and `conditionFields` too, as functions with no caller in `src/`. **Done.**
4. Remove `ruleArrows`, `groupArrows`, `moveRule`, `moveGroup` and `fieldAfter` now. **Done.**

My questions, for the record:
- Q1 (picks and `section`): (a) widen, or (b) split. Recommended (a). Answered (a).
- Q2 (`rule-row.tsx` and `rule-panel.tsx` in the Change): recommended yes. Answered yes.
- Q3 (`ruleFields` and `conditionFields`): recommended leave. Answered remove.
- Q4 (arrows and `fieldAfter`): recommended yes. Answered yes.

## What changed

- **`src/browser/view/program-editor.ts`:** the two re-export blocks are gone. The pick functions (`conditionPick`, `actionPick`, `conditionTargetPick`, `actionTargetPick`), their private helpers (`knownResources`, `knownActions`, `sectionsOf`, `resourcePick`, `placePick`) and `PICK_REASONS` moved to `rule-picks.ts`. Removed with no caller in `src`: `ruleArrows`, `groupArrows`, `moveRule`, `moveGroup`, `fieldAfter`, `ruleFields`, `conditionFields`. `actionCellLabel` is now exported, since `actionFieldValue` and the picks both use it. `dropGroup` is kept, since `rule-drag.ts` uses it.
- **`src/browser/view/rule-picks.ts`:** takes over the picks. The cells of a condition are sorted by `place`, stable, within the whole list. Within each group that is the order the sections gave before, since the sections never disagreed with `place` inside one group (`other` is the only group with two sections, `always` in `start` and `opponentHealthBelow` in `opponent`, both at place 1, and the data order puts `always` first). The action cells keep the data's key order and are filtered by group, as before. `PICK_REASONS` is exported from here. Prettier reformatted the file after I wrote it; formatting only.
- **`src/browser/view/rule-pick.tsx`:** imports `conditionTargetPick` from `rule-picks.js`.
- **`src/browser/view/rule-row.tsx`, `src/browser/view/rule-panel.tsx`:** import lines only, pointed at `rule-sentence.js` and `condition-edits.js`.
- **`src/browser/view/chronicle-entries.ts`, `end-window-lines.ts`, `now-lines.ts`:** the importers of re-exported names point at `rule-sentence.js`; `ruleNumber` stays on `program-editor.js`, where it is defined.
- **`src/browser/sim/data/conditions.ts`:** the `section` field, its twelve data lines, `CONDITION_SECTIONS` and `ConditionSectionId` are removed. The `place` comment is reworded: it orders a group, and a tie keeps the data's order. `group` is unchanged.
- **`tests/sim/item-at-least.test.mjs`:** line 147 (`section: "world"`) removed. The row assertion already reads `group: "backpack"` at line 145; the `decision:` line on D-290 stays.
- **`tests/sim/data.test.mjs`:** three `section` assertions removed (lines 873, 920, 933). This file is not named in the slice's Change. The slice's Goal removes the `section` field, and these assertions read it, so they had to change for the slice to be coherent. Named here as a reach beyond the Change.

## Checks run

Each `npm test -- <file>` runs one file after a build.

- `git ls-files ... | xargs -0 rg -U 'export\s+\{[^}]*\}\s+from'` — exit 123 (a batch had no match, as the method warns). No line of `src/browser/view/program-editor.ts` is printed. The other hits are in `src/browser/sim/run.ts` (`export { meetsSolving, solvingRequirements } from "./solving.js"`, not this slice's file) and in test strings.
- `npm test -- tests/view/chronicle-entries.test.mjs` — exit 0, 16 pass.
- `npm test -- tests/view/end-window-lines.test.mjs` — exit 0, 12 pass.
- `npm test -- tests/view/now-rows.test.mjs` — exit 2: "The selected test file does not exist." The file in the repository is `tests/view/now-lines.test.mjs`; I ran that instead — `npm test -- tests/view/now-lines.test.mjs` — exit 0, 13 pass.
- `npm test -- tests/sim/data.test.mjs` — exit 0, 66 pass.
- `npm test -- tests/view/rule-picks.test.mjs` — exit 0, 10 pass.
- `npm test -- tests/view/rule-pick-view.test.mjs` — exit 0, 16 pass (named by the coordinator).
- `npm test -- tests/view/condition-window.test.mjs` — exit 0, 23 pass (named by the coordinator).
- `npm test -- tests/sim/item-at-least.test.mjs` — exit 0, 7 pass.
- `python -B scripts/test.py tests/quality/test_function_and_file_size.py` (the one the Checks name, run through the test gate) — exit 0, 2 tests OK. No function or file over the size threshold.
- `npx eslint` on all eleven changed files — exit 0.
- `npx prettier --check` on all eleven changed files — exit 1 on the first run (`rule-picks.ts` needed formatting); after `npx prettier --write src/browser/view/rule-picks.ts` the check passes, exit 0.
- `npm run typecheck` (`node scripts/build.mjs --check`) — exit 0.
- Other tests that import the changed modules, all exit 0: `tests/view/chronicle-loot`, `condition-edits` (22), `condition-frames` (7), `gear-rule-panel` (4), `gear-words` (7), `hatchet-time` (4), `hints-run-screen` (8), `item-verb-panel` (7), `now-frame` (5), `rule-editor` (51), `rule-panel-descriptions` (4), `shared-controls` (177), `world-look` (10); `tests/sim/descriptions` (2), `rule-pick-data` (4), `acceptance` (5), `first-map-balance` (5); `tests/balance/check-map` (8), `cli` (35), `progression` (38).
- Expected to fail until Slices 29 and 30, each failing on a missing export at import, as the plan announces: `tests/view/program-editor.test.mjs` (`CONDITION_SECTIONS` is missing from `conditions.js`), and `gear-editor`, `item-at-least-editor`, `spells-pick`, `pressure-pick`, `repair-pick`, `suppressed-pick` (`actionPick`, or `conditionFields` for `item-at-least-editor`). All exit 1.
- `python -B .the-way/elements/common/foundation_check.py` — exit 1, 38 errors. All are quotations in test files this slice does not touch (`tests/view/program-editor.test.mjs`, `item-at-least-editor.test.mjs`, `spells-pick.test.mjs` and similar), which Slices 29 and 30 rewrite. None is in `tests/sim/item-at-least.test.mjs` or `tests/sim/data.test.mjs`. I did not measure these 38 on the base.

I did not run the full `npm test`; the cycle holds it back.

## Own-work check

- **Requirement:** the picks show the same cells, in the same order, with the same reasons, and the removed names leave nothing behind that a caller still needs.
- **Checks:** the three pick-view suites (`rule-picks` 10, `rule-pick-view` 16, `condition-window` 23) and `rule-editor` (51) pass; the size test passes; typecheck passes.
- **What the checks do not show:** no test compares the old cell order with the new one directly. The argument for the order is above (the `place` sort within groups, and the one tie in `other`). A direct comparison against the base build would close it. I did not run one.
- **Walk:** none. The change alters no behaviour a user sees: the pick cells keep their output (the checks above), so `walkthrough.md` does not apply, and I did not open the browser.

## Reach beyond the dispatch

- `tests/sim/data.test.mjs` (three lines): required by the removal of `section`; the file is not in the Change.
- `tests/sim/item-at-least.test.mjs` is in the Change, as the Goal names it.
- No other file outside the Change was edited.

## Working copies

None made. The check outputs are log files in `.runs/executor-28/` under the worktree, for reading; they are not copies of the repository.

## Unread material

- `.the-way/task-cycle/change/walkthrough.md` and `ui_check.md` — not read; no change of what a screen shows.
- `src/browser/view/pick-cells.ts` — not read; searched by grep only. See the search results below.
- `foundations/decisions.md`, D-290 and D-289 — not read beyond the quotations in the tests.
- The plan `plan.md`, Slice 28 section — read whole, in its widened form.
- `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`, `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-content-data.md`, `src/browser/AGENTS.md` — read whole.
- Every changed file was read whole before the change, including `tests/sim/data.test.mjs` (two chunks) and `tests/sim/item-at-least.test.mjs`.

## Searches not found or unclear

- `tests/view/now-rows.test.mjs` — named in the Checks; not in the repository. Ran `tests/view/now-lines.test.mjs` instead.
- `PickSection` in `src/browser/view/pick-cells.ts` is now unused (its only user was `program-editor.ts`). `pick-cells.ts` is not in the Change; I did not remove it. The reason to decide: a type with no user is dead code by the same rule as the functions removed here.
- Whether the 38 foundation errors exist on the base: not measured.

## Other places that state what changed

- `src/browser/view/rule-picks.ts` header — rewritten; no longer says the pick functions of `program-editor.ts` stay in use.
- `src/browser/sim/data/conditions.ts` — the `place` comment and the `CONDITION_GROUPS` comment reworded.
- `src/browser/view/pick-cells.ts` header — says `program-editor.ts` and `item-target-pick.ts` do not import each other; still true, and not edited.
- Stale references left for Slices 29 and 30 (the test files they rewrite): `tests/view/program-editor.test.mjs`, `tests/view/gear-editor.test.mjs`, `tests/view/item-at-least-editor.test.mjs`, `tests/view/spells-pick.test.mjs`, `tests/view/pressure-pick.test.mjs`, `tests/view/repair-pick.test.mjs`, `tests/view/suppressed-pick.test.mjs`.
- Foundation entries: none changed.

## Defects left uncorrected

- `src/browser/sim/run.ts` — `export { meetsSolving, solvingRequirements } from "./solving.js";` is a re-export, the same pattern as this slice's, outside its file and its Change. Named, not corrected.
