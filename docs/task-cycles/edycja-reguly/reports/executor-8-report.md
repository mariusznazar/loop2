# Executor 8 report — slice 8, tests first: „Objaśnienia” in the header of the program

**Status:** done

**Commit:** `9bf01d74` — test: read the switch „Objaśnienia” in the header of the program on both screens, and none in the window of a rule

## Files changed
- `tests/view/shared-controls.test.mjs` (small edit; import of `rule-window.js` replaced by `sim/game.js` and `program-head.js`; `SWITCH_LABEL` now „Objaśnienia”; the case that read `RuleWindowTop` now draws `ProgramsHead` with a `descriptions` setting and reads the switch there)
- `tests/view/rule-panel-descriptions.test.mjs` (rewritten around the header; four cases)
- `tests/view/descriptions-game.test.mjs` (rewritten around the header; four cases, two of them new for the screen of a map run)

(git diff --stat before commit: +227 / -66 lines over the three files.)

## Checks (command, exit code)
- `npm test -- tests/view/rule-panel-descriptions.test.mjs` — exit 1: fails in the two cases of the switch ("one switch stands on run: expected 1, got 0"; same place in the other case); the other two cases pass.
- `npm test -- tests/view/descriptions-game.test.mjs` — exit 1: all four cases fail at "expected 1, got 0" (no header switch exists yet), which is the assertion, not a missing module.
- `npm test -- tests/view/shared-controls.test.mjs` — exit 1: only the two cases of the header switch fail ("the header holds the switch of a setting: expected a true value, got null"); every other case passes.
- `npx prettier --check tests/view/shared-controls.test.mjs tests/view/rule-panel-descriptions.test.mjs tests/view/descriptions-game.test.mjs` — exit 0.
- `python -B .the-way/elements/common/foundation_check.py` — exit 1 overall, from files outside this slice (e.g. `tests/view/account-screen.test.mjs:4953`, `tests/view/condition-lines.test.mjs`); no line names any of my three files. Not measured on the base; those files are not in my Change.

The full gate was not run (not mine).

## Own-work check
Requirement most likely unmet: "one setting for both screens, off where the browser stored it off, no switch in the window of a rule". Checks written: header switch counted once per screen on both modes (`createProgramPanel` "run" and "programs"), turning it off from the run header must move the Programy header, every window and the stored value, and no rule call is made; a window must hold no button „Objaśnienia” or „Opisy”; the game view shows the switch off where `loop2-descriptions-1` holds "off", on both screens. All fail now for the missing switch and none at a missing module, so they fail at their assertions.

## Choices (contract assumptions Slice 9 must meet or the tests change)
1. In `shared-controls.test.mjs` the header is drawn as `ProgramsHead` from `program-head.js` with props `state`, `shown` and `descriptions` (the setting object, as `RulePanelView` takes it today); the switch reads its state from the setting (`on`/`subscribe`), no `described` prop is passed. Rejected: `RunHead` (needs about twenty props and refs). Cost if wrong: Slice 9 names the prop otherwise and these two cases change that line.
2. The windows in `rule-panel-descriptions.test.mjs` still get the setting through the `descriptions` prop of `RulePanelView`, as today; the header comes from `createProgramPanel(controls, mode)` with `controls.descriptions`. If Slice 9 changes how a window learns the setting, `mountWindows` changes.
3. The header switch is found as a button with text „Objaśnienia” outside `.rule-panel`, and "over the list" is tested as standing before the first `.rule-list-header, .rule-list-row` in the panel; no class of the header is fixed.
4. Added two cases for the screen of a map run in `descriptions-game.test.mjs` (address `#/postac/1/przejscie`), because the Goal names both screens.
5. The legend is not tested here (the Goal of this slice does not name it).

## Quotations
`decision:` lines quote D-486 (first sentence, the sentence of the descriptions, the sentence "The switch works alike in the computer layout…") and D-501 (the sentence of the switch of a setting), each a sentence or its beginning; the foundation check names none of them.

## Walk
none for this slice (handoff). No behaviour of the running product changes: only tests.

## Reaches beyond the dispatch
- `tests/sim/program-fixture.mjs`, `tests/sim/understanding-fixture.mjs`, `tests/view/program-panel.test.mjs:1-200`, `tests/view/hints-run-screen.test.mjs`, `tests/view/run-screen-phone-acts.test.mjs` (read for how to build a state with a map run, a panel and a game view), `src/browser/view/program-head.tsx` and `program-panel.tsx` (names of the head components and props), `.runs/task-cycles/edycja-reguly/plan.md` Slice 9 (read to learn which file holds the switch). Why: the tests need an existing fixture and the header's component names.

## Working copies
None made apart from logs `.runs/executor-8-*.log` in the worktree's ignored `.runs/` (left; not a worktree or a clone).

## Other places that state what changed
Searched for `Opisy` over files git lists outside `.the-way` (`rg`). Places that still state the old switch, all outside my Change and left for their slices (Slice 9 for the source, Slice 10 for `descriptions-setting.ts` and `game-view.ts`, the foundation step for guidelines):
- `src/browser/view/rule-window.tsx:3,73,79,111,137` · `src/browser/view/rule-panel.tsx:19,189,355,517` · `src/browser/view/program-panel.tsx:101,375` · `src/browser/view/program-panel-acts.ts:6,26` · `src/browser/view/rule-pick.tsx:128` · `src/browser/view/controls/react-switch.tsx:2` · `src/browser/program-panel.css:719` · `src/browser/kitchen-sink/control-samples.tsx:333`
- `src/browser/view/descriptions-setting.ts:2,27` · `src/browser/view/game-view.ts:217` (Slice 10)
- `tests/view/descriptions-setting.test.mjs:1,45,52` (quotes D-486's old first sentence; Slice 10)
- `guidelines/styleguide-browser-view.md:499,569` · `guidelines/testing.md:177` (guidelines; not mine)
- `foundations/decisions.md:11355,11359` (Rejected/violates lines; stay as they are)
My own `descriptions-game.test.mjs:110` names „Opisy” on purpose (the test that no window holds the old switch).

## Unread material
- `tests/view/shared-controls.test.mjs`: read lines 1-70 and 3600-3780 only (the file has 5134 lines; the change touches the import and the one case); the rest is unread. A grep showed no other use of `RuleWindowTop` or „Opisy” there.
- `guidelines/coding.md` and `guidelines/styleguide-browser-view.md`: not read (the slice changes tests only; `guidelines/testing.md` read whole).
- `src/browser/view/rule-window.tsx`: read lines 60-190 only (as the Read names).

## Searches not found or unclear
- The plan names no component for the header of the program switch beyond `program-head.tsx`; choice 1 above stands in for it.
- `foundation_check.py` exits 1 on files outside this slice; not measured on the base.
