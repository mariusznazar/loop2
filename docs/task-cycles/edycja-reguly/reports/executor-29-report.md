# Executor report — slice 29, "The tests of the editor point at the defining modules"

**Status:** done with concerns

**Commit:** `4612a128` on `task/edycja-reguly` — `test: :white_check_mark: point the tests of the program editor at the modules that define each name, drop the cases of the functions slice 28 removed, read the picks from rule-picks.ts, and quote the current wording of D-93, D-124, D-288 and D-306 (slice 29, D-290)`

**Files changed:** `tests/view/program-editor.test.mjs` — 114 insertions, 287 deletions.

**One-line check result:** `npm test -- tests/view/program-editor.test.mjs` exit 0, 61 of 61 pass; `npx prettier --check` exit 0; foundation check lists no failure in this file, but reports 19 failures in 7 other files (not changed by this slice, see concerns).

**Report path:** `.runs/task-cycles/edycja-reguly/reports/executor-29-report.md`

## Base state

On the slice's base the whole file failed at import: `SyntaxError: ... does not provide an export named 'CONDITION_SECTIONS'` (`tests/view/program-editor.test.mjs`, line 8 at base). Slice 28 had left it failing, as the Goal says.

## What changed

1. **Imports.** Each name now comes from its defining module:
   - `withCondition*` from `src/browser/view/condition-edits.ts`;
   - `actionSentence`, `conditionSentence`, `countText`, `groupSummary`, `ruleSentence` from `src/browser/view/rule-sentence.ts`;
   - `actionPickGroups`, `actionTargetStep`, `conditionPickGroups`, `conditionTargetPick`, `PICK_REASONS` from `src/browser/view/rule-picks.ts`;
   - `CONDITION_GROUPS` (replacing `CONDITION_SECTIONS`) from `src/browser/sim/data/conditions.js`.
   The names still in `program-editor.ts` stay imported from it.
2. **Cases of removed functions went** (`moveRule`, `ruleFields`, `conditionFields`, `fieldAfter`, `ruleArrows`, which Slice 28 removed):
   - "„↑” and „↓” swap a rule with its neighbour…";
   - "the fields of a rule: the number only where…";
   - "the field after a pick follows the order…";
   - "the arrows are off only where no group stands…";
   - "„↓” on the last rule of a group makes it the first of the next…".
   Inside kept cases, only the lines calling a removed function went: two `keep(moveRule…)` lines in "every program the editor builds passes setProgram"; the `moveRule` block and its D-297 comments in "rule edits preserve other groups…"; the `ruleFields` loop (and its `rule` helper) in "picking the verb takes the first known target, picking a target changes the rule" (title shortened from "the rule of a verb with an item target has a field of its target; …").
3. **Pick cases read `rule-picks.ts`.** `actionPick` became `actionPickGroups` and `conditionPick` became `conditionPickGroups`. Both return named groups with `id`, `label`, `shown`, `cells`; `cellsOf` works on them unchanged. `actionTargetPick` is no longer exported, so the file has a local helper `targetCells(state, held)` over `actionTargetStep`, returning the step's cells or `null` where the action names no target.
   - "the actions of the pick stand in six named groups": reads `section.label` instead of `section.name`.
   - "the conditions of the pick stand in four sections with no names" renamed to "…four named groups": expects `Ciało`, `Plecak`, `Teren`, `Inne` with their cells, and `shown` true only for `Inne`.
   - "a section holds only what the Understanding holds" renamed to "a group holds only…": expects `[[], [], [], ["Zawsze"]]`.
   - `group.name` became `group.label` in "a value the rule holds outside the pick…".
4. **The case of the sections of the conditions** (now "every action names one of the six groups and every condition one of the four named groups of the data") checks `def.group in ACTION_GROUPS` and `def.group in CONDITION_GROUPS`.
5. **Stale quotations in this file replaced** with the current wording of the foundation sentence each case checks:
   - D-290: "The pick of an action sets the actions in six named groups"; "The pick of a condition sets the conditions in four named groups" (replacing the two-columns sentence);
   - D-288 (3 places, in the drop cases): "Rules, within a rule group and between groups, and whole groups move by a drag of the whole row of the rule or header of the group";
   - D-124 (2 places): "„+ reguła” adds a program rule at the end of its rule group and opens the editing of the rule (D-288)";
   - D-306 (1 place, in the item-target case): "Each pick changes the rule at once, a pick of the value already picked included";
   - D-93 (1 place, group summary case): the sentence that begins "On Programy and on the screen of a map run the list of rules stands under the line „sprawdzany od góry — …”" (the group sum is stated inside that sentence).
   The header comment of "rule edits preserve…" now cites D-90 only.

## Own-work check (section 3)

- **Requirement:** the file imports each name from its defining module, drops the removed functions' cases, reads the picks from `rule-picks.ts`, the sections case reads the four named groups, and the file passes.
- **Check:** `npm test -- tests/view/program-editor.test.mjs` — exit 0, `ℹ tests 61`, `ℹ pass 61`, `ℹ fail 0`. The foundation check lists no line for `tests/view/program-editor.test.mjs`.
- **Probe of the pass:** the first run after the import and case edits showed one failure, "condition opponentHealthBelow shares other/1" (see concern 1); it was resolved by the narrowing below, and the run after that passed.
- **Mutation in the head:** the pick cases still assert labels, greyed flags, reasons, notes and chosen flags of the cells, so a wrong cell or a wrong group order fails them; the `targetCells` helper returns `null` for an action with no target, which the case "a target is picked from the resources…" asserts.

## Concerns

1. **Data question, `place` is not unique within a group.** `src/browser/sim/data/conditions.ts`: `always` (group `other`, place 1, line ~84–87) and `opponentHealthBelow` (group `other`, place 1, line ~199–205) share their place. The old check compared `section/place`, which no longer exists. I narrowed the case to group membership and dropped the place-uniqueness assertion. Question for the cycle: should `place` be unique within each group, and is the pick's order meant to follow `place`? I did not change the data.
2. **Other test files still import removed names from `program-editor.js`:** `tests/view/gear-editor.test.mjs:16` and `:114`, and `tests/view/item-at-least-editor.test.mjs:8` and `:180`, use `conditionFields`, which Slice 28 removed. Both files fail on import at base. They are outside this slice's *Change*, so I did not touch them; they belong to a later slice.
3. **Foundation check: 19 failures in 7 other files**, none in this file: `guidelines/styleguide-browser-view.md` (`D-511` withdrawn, 7 lines), `tests/sim/condition-marks.test.mjs` (5), `tests/view/item-at-least-editor.test.mjs` (2), `tests/view/pressure-pick.test.mjs` (1), `tests/view/repair-pick.test.mjs` (2), `tests/view/spells-pick.test.mjs` (2). I did not change those files.
4. **Cases dropped rather than rewritten:** the five cases listed under "What changed" 2, since their requirement is the removed functions' own behaviour (move, arrows, field order) and the Goal says those cases go. If the cycle wants the "↓/↑ moves a rule into the next group" requirement covered, it needs a different function in `program-editor.ts`; no such function exists after Slice 28.

## Unread material

- `.the-way/task-cycle/change/walkthrough.md`, `ui_check.md`: not read; the slice has no walk and changes no screen.
- `.runs/task-cycles/edycja-reguly/task-frozen.md`: read lines 115–124 only (the handoff's *Read* range).
- `.runs/task-cycles/edycja-reguly/plan.md`: not read; the slice text is in the handoff.
- `src/browser/view/rule-picks.ts` lines 120–240 (the cell builders `conditionCells`, `actionCells`, `resourcePick`, `placePick` and `targetNote` body): not read; the exported signatures and the `actionTargetStep` body were read.
- `src/browser/view/rule-sentence.ts`, `src/browser/view/condition-edits.ts`: read only the exported signatures (grep and the lines around `withConditionKind`), not whole.
- `foundations/decisions.md`: D-306 (11122–11140) and D-290 (11008–11048) read whole; D-93 read at 9171–9180 only (the sentence the test quotes); D-288 read at 10582–10592 only; D-124 found by grep (8800–8803), not read whole.
- `guidelines/styleguide-browser-view.md`, `guidelines/coding.md`, `guidelines/testing.md`: read whole (the styleguide in two reads, 1–959 and 960–1746).
- `tests/view/program-editor.test.mjs`: read whole before the first change.
- `.ai/rules/git.md` (user's rules): read before the commit, as the hook asked.

## Searches not found or unclear

- `CONDITION_SECTIONS`, `actionPick`, `actionTargetPick`, `conditionPick`, `conditionFields`, `fieldAfter`, `moveRule`, `ruleArrows`, `ruleFields` — searched in `src/browser/view/*.ts*` and `src/browser/sim/data/*.ts`: not exported by any module after Slice 28 (except `actionTargetPick`, which exists as a private function in `rule-picks.ts`). Not found as exports; the test file used them, so the cases went or were rewritten.
- `section` vs `group` naming of conditions: the test's old `CONDITION_SECTIONS` case had no successor name in the data; `CONDITION_GROUPS` (four keys: `body`, `backpack`, `terrain`, `other`) was taken as the successor. Unclear whether the slice intended that.
- The D-93 group-sum requirement is not at a sentence start in its entry; quoted by the sentence start that contains it (see the change list).

## Other places that state what changed

- Searched the repository (tracked files, excluding `.the-way`) for importers of `program-editor.js` and for the removed names. Found the two other test files in concern 2 (not changed, outside the *Change*) and no other statement of the removed functions in `src/`.
- No file outside `tests/view/program-editor.test.mjs` was changed. The foundation entries are untouched.

## Working copies

- None made. The only files I created are outputs of my own check runs under the worktree's `.runs/` (base run, three test runs, two foundation outputs), which I removed.
- No worktree or clone was made.
- No screenshot, no walk.

## Defects left uncorrected

- None in this file. Concerns 1 and 2 above are the defects I met outside the file.
