# Executor report — slice 13 (switch of the direction)

**Status:** done with concerns

Concerns: six view test files still fail on the slice's base and after it, with the same failing test names; one sentence of D-306 *Verification* is now out of date (foundations are outside my *Change*).

## Files and commit

Commit `38cd2c00` feat: :sparkles: switch the direction of a condition in the editing of a rule and of a group

| File | + | - |
|---|---|---|
| src/browser/view/condition-edits.ts | 24 | 4 |
| src/browser/view/program-editor.ts | 7 | 2 |
| src/browser/view/rule-panel.tsx | 9 | 0 |
| src/browser/view/rule-pick.tsx | 48 | 6 |
| tests/view/condition-direction-switch.test.mjs (new) | 217 | 0 |

Worktree left clean, not pushed.

## Checks

Commands `npm test -- <file>` and `npm run typecheck` ran through `python ../../heavy/heavy.py --`.

- Test written first, before the code: `npm test -- tests/view/condition-direction-switch.test.mjs` exit 1, 5 of 5 fail. That first run stopped on wrong method names of my own test (`assert.deepStrictEqual` is not on the helper of `page-document.mjs`), so it was no assertion failure. After fixing the test I put `src` back to the base and ran it again: exit 1, 5 of 5 fail for the expected reason (labels `["Liczba","Cel warunku"]` without „Kiedy spełniony”, 0 switches where 1 is expected, no switch to read buttons from).
- The same command on the final commit: exit 0, 5 pass.
- `tests/view/condition-edits.test.mjs`: exit 0, 23 pass.
- `tests/view/rule-panel.test.mjs` of the plan's *Checks*: **does not exist**. In its place: `rule-pick-view`, `condition-window`, `rule-editor`, `rule-panel-descriptions`, `gear-rule-panel`, `gone-part-editing` (base and after).
- `npm run typecheck`: exit 0. First run exit 1 (`toReversed` is not in the target library), fixed.
- `npx eslint` on the five files: exit 0 (first run exit 1, same cause). `npx prettier --check` on the changed source files: exit 0.
- `npm test -- tests/quality/test_function_and_file_size.py`: exit 0.
- Pass, exit 0: `gear-rule-panel`, `gone-part-editing`, `rule-editing`, `rule-editing-place`, `program-panel`, `rule-signs`, `rule-plaques`, `tutorial-campfire-editing`, `rule-legend`, `condition-lines`, `condition-frames`, `descriptions-game`, `shared-controls`.
- Fail on the base and after, exit 1, the same failing test names both times (tests after the change / failing): `rule-pick-view` 17/4, `condition-window` 23/10, `rule-editor` 51/2, `rule-panel-descriptions` 4/1, `tutorial-bracket` 1 failing, `item-at-least-editor` 1 failing. They are not made to pass here: the files are outside my *Change*. The names I read point at older slices' renames; I did not diagnose each.
- **Expect more in these files:** `tests/view/rule-pick-view.test.mjs` (about lines 255-277) and `tests/view/condition-window.test.mjs` (about line 582) expect the labels of an open pick as `["Liczba", "Cel warunku"]` or `["Liczba"]`. For a condition with two directions the pick now has „Kiedy spełniony” before them. Whoever repairs their old names must add that label; today those tests fail before or with that list, so the failing names did not change.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 68 errors, none naming my test file (one did, a quotation that did not begin a sentence of D-306; fixed). The errors are not compared one by one with the base; my diff touches no foundation file and no other test.
- Full suite: not run (CI on the request).
- One mishap: I ran `npm run local` while a batch of tests was running; its build failed with `ENOTEMPTY` on `dist/public`. The two tests that failed in that batch were then rerun alone, on the change and on the base.

## Own-work check

Requirement most at risk: a change of direction keeps the number and the target, and writes today's direction by leaving the key out. Check: the first case of the new test (`deepEqual` of the whole condition after both switches, and no commit for the button in force), plus the walk. Both passed.

## Walk

Windows 11, Chromium of Playwright CLI 0.1.22, headless, local game (`npm run local`), game state composed with the simulation's functions and sent by the save request. Computer 1280 x 720 without touch; phone 360 x 740 with touch (`tap`).

| Case | By what | Verdict |
|---|---|---|
| Switch „Kiedy spełniony” under the list, above number and target | Programy editor, rule, both layouts, element boxes and screenshot | pass |
| Change of direction changes row and sentence at once; 5 szt. and Patyk kept | the same | pass |
| Button in force changes nothing | the same | pass |
| „Ognisko tutaj”: „jest / nie ma”, no number | the same | pass |
| „Zdrowie” picked after „jest” starts „poniżej”, 50 | the same | pass |
| Bracket: none with no row open; in a row, „puste / zajęte” changes that row | the same | pass |
| Group editing: switch changes the group's condition, 70 % kept | the same | pass |
| Keyboard and focus: Tab from the chosen cell to the switch, Enter and Space choose, Tab on to the number, Shift+Tab back, focus ring visible, focus stays on the pressed button | computer layout, and the same keys in the phone session | pass |
| Phone: buttons at least 48 x 48; no side scroll, no text over a frame, no touch area under 48 | element boxes and `phone-measure.js` with the pick open (Miejsce wyposażenia rule, „Zdrowie” row) | pass |
| Map run screen (phone): switch works on the copy and the mark beside the row turns from ✓ to ✗ | Skraj lasu, paused at minute 0 | pass |
| Condition with one direction („Zawsze”) has no switch | not walked; held by the new test | unchecked in the browser |
| Side observation | the Plecak group still lists „Mam co najmniej” beside „Zapas”, while point 1 of the task makes them one „Zapas”; not part of this slice | named |

Console: no errors, no warnings. **What I did not check:** the map run screen on the computer layout; a real phone; Firefox and Edge; the refusal of „Zawsze” to show a switch in the browser. No screenshot was kept or shown to the human. No requirement of point 2 is left to a later slice.

## Choices

- The switch is its own component `DirectionRow` in `rule-pick.tsx`, beside `NumberRow`, rather than lines inside `ConditionPickView`; cost if wrong: none beyond moving it.
- Its values are the strings `"plain"` and `"opposite"`, because `onChoose` carries a string; `changedProgram` turns them into the boolean of `withConditionDirection`. Rejected: a separate handler, which would grow `RulePanelView`.
- `FIELD_LABELS.conditionDirection` holds „Kiedy spełniony”, used for both the visible label and the group's accessible name.

## Other places that state what changed

Searched (src, `.claude`, foundations, guidelines, then all tracked files but `.the-way`): „number and the target”, „switch of the direction”, „Kiedy spełniony”, „liczbą i celem”, the old names „Puste” and „Zapas poniżej”.

- Changed: header and `ConditionPickView` comments of `rule-pick.tsx`; the three comments with old names named by the plan (`rule-pick.tsx` `cellDescriptions`, `condition-edits.ts` `withConditionKind`, `program-editor.ts` `offeredItems`).
- Named only, outside my *Change*:
  - `foundations/decisions.md:11822-11826` (D-306 *Verification*): „No invariant and no test checks ... the switch of the direction and the direction a condition starts in” — the new test now checks both.
  - `guidelines/styleguide-browser-view.md:989`: lists what an open row unfolds as „wybór warunku, liczba, cel”, without the switch (it can be read as part of the pick).
  - `tests/view/rule-pick-view.test.mjs:14`: header names the labels „Liczba” and „Cel warunku”.
  - Old names in comments: `src/browser/view/rule-picks.ts:345` and `:363`, `src/browser/sim/gear-places.ts:16`, `src/browser/sim/element-words.ts:43` („Puste — Głowa” as an example), and the comment over `CONDITIONS` in `src/browser/sim/data/conditions.ts` (names „Mam co najmniej”, which the data still hold).
- No code was taken over, so no repeat to merge.

**Unread material:** none of *Read*. The loop2-play skill was read by the ranges the plan names.

**Searches not found or unclear:** `tests/view/rule-panel.test.mjs`, named in the plan's *Checks*, does not exist.

**Reaches beyond the dispatch:** D-376 and D-491, read to quote them in the new test; `condition-field.tsx` (the lines of the joined switch), `react-joined-switch.tsx`, `types.ts` (`Condition`), `program-check.ts` (`checkCondition`), `page-document.mjs` (`assert`) and `rule-pick-view.test.mjs`, read to write the code and the test.

**Commands over 15 minutes:** none.

**Working copies:** `.runs/executor-13/` (logs, walk scripts, composed state, screenshots, a patch of `src` used for the red and base runs) and `.playwright-cli/` in the worktree; both removed. The local game and the browser are closed.
