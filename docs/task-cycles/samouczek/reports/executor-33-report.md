Executor of slice 33 (the step of the campfire in the editing of a rule) — report

**Status:** done with concerns (concerns: three files outside the slice's *Change* edited for the plumbing, guidelines read in part, see Reaches and Unread material).

## Commits
- `27cc0bda` feat: the editing of a rule marks the row of the action and tells the tracker the pick of an action, so the step on the campfire stands there at the pick ... (4 files).
  - `src/browser/view/rule-panel.tsx` (in *Change*): the row of the action is wrapped in an element carrying `data-tutorial="ruleActionPick"`; the hook `usePickedAction` keeps the action the player picked, keyed by the open key of the editing (so another rule, another group or a closed editing starts with none and an editing opened on a rule that holds the action reports none), and tells the tracker `report({ pickedAction })` in an effect and `null` on unmount; `choose("action", …)` records the pick; a new optional prop `hints`.
  - `tests/view/tutorial-campfire-editing.test.mjs` (in *Change*): new, 3 cases.
  - `src/browser/view/program-panel.tsx` and `src/browser/view/program-panel-acts.ts` (outside *Change*, see Reaches): the tracker reaches the editing as `ProgramPanelControls.hints`, given by `createProgramPanelActs` from `store.hints`, passed through `ProgramPanelView` to `RulePanelView`.
- The tracker, the data (`secondPlace` of the hint `campfire`, element `ruleActionPick`) and the layer were in place from slices 21–23 and 31; the slice supplies the mark and the report.

## Checks (command, exit code)
No full gate run. One file per `npm test --`.
- `npm test -- tests/view/tutorial-campfire-editing.test.mjs`: first run, before the code, exit 1, all 3 cases failing at assertions (`the row of the action is marked once: expected 1, got 0`; `a pick of lighting: expected [{"heading":"Podpowiedź","title":"Ognisko"}], got []`; `expected [...Ognisko], got []`). After the code, exit 0, 3 pass.
- exit 0, each: `tests/view/rule-editing.test.mjs`, `screen-focus`, `account-screen`, `rule-editor`, `rule-pick-view`, `program-panel`, `tutorial-copy-amber`, `tutorial-tracker`, `rule-panel-descriptions`, `rule-editing-place`, `gear-rule-panel`, `item-verb-panel`, `condition-frames`, `condition-window` (all `tests/view/*.test.mjs`); `tests/invariants/test_browser_view_token_values.py`; `tests/quality/test_function_and_file_size.py`.
- `npx eslint` on the four changed files: exit 0. `npx prettier --write`: unchanged.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1 with exactly the two allowed lines (`guidelines/styleguide-browser-view.md:1498`, `:1524`, D-517). A first run showed `tests/view/tutorial-campfire-editing.test.mjs:287: the quotation stands in no binding sentence of D-482` (I had quoted a half of the sentence that ends at a semicolon); corrected to the whole sentence, then only the two allowed lines remain. Decision lines in the test: D-482 ×3 (two quote the campfire sentence, one the sentence on counting as shown).
- Failing tests on the base: none failed after the change, so no base run was needed.
- Not run: the full gate; `check_instructions.py` (not named by the slice).

## Own-work check
Requirement most likely not met: "the step stands there at that pick, not at the opening of an editing that holds it already" and "after the hints were brought back" and "counts as shown at either place". Checks (jsdom, real store, tracker, layer, run screen, program panel with the real acts): opening the editing of a rule whose action is explore or craftCampfire shows no step; picking another action shows none; picking „Wytwórz — ognisko” (or „Zapal”, in a rule that holds crafting) shows „Podpowiedź · Ognisko” with „Rozumiem” alone, at the row marked once; with the hints not brought back the pick shows none and nothing counts; the step goes at a pick of another action and at „Gotowe” and then counts as shown (`campfire` in `hints.shown`); „Rozumiem” counts it. Mutations in the head: no mark (case 1 fails), report at the open (case 2 fails), report not cleared on unmount (case 3 „Gotowe” fails), `restored` ignored (case 2 second half fails). Not tested at a level of its own: the pick of „Zasil” (feeding), same list of actions in the data of the hint; the band-passed condition lives in the tracker and its test (`tutorial-tracker.test.mjs`).

## Walk of the running product (`walkthrough.md`, `ui_check.md`)
The change alters what the editing of a rule shows (a step at the row of the action after a pick), so the walk applies. Where checked: Windows 11, Chromium through Playwright CLI 0.1.22, `npm run local` over HTTPS at a local address; desktop 1280 × 720 with a mouse, phone 360 × 740 with touch (`.playwright/cli.phone.config.json`, taps). State composed as `loop2-play` gives (one-off script with `withEdgeSolved(newKnowingGame())`, character „Ala”, a map run on Las, one rule „Zawsze → Eksploruj”, all hints but the campfire counted as shown, `restored: true`, checked with `loadSavedGame`), sent with `PUT /api/saved-game` to a made-up account at `example.test`.

| Case | By what | Verdict |
|---|---|---|
| The row of the action carries the mark once and no step stands at the opening of the editing and at the opening of the pick | DOM read, both layouts | pass |
| Pick of „Wytwórz — ognisko” in the group „Ogień”: step „Podpowiedź · Ognisko” with „Rozumiem” alone stands at the row | DOM read + screenshot, both layouts | pass |
| The frame covers neither the lit row, nor the menu bar, and the page does not scroll sideways | `getBoundingClientRect` overlaps (0 px² with the row, none with the menu bar), `scrollWidth > clientWidth` false | pass, both layouts |
| „Rozumiem” closes the step | DOM read (0 steps after), desktop | pass |
| Side observation | see below | — |

Screenshots (made-up account only, no address visible), commit `14bf3b9b105705aa32bfc402df7e9113679f7985` of `github.com/mariusznazar/screenshots`, branch `loop2/samouczek`, directory `loop2/samouczek/`, files `w33-desktop-01-campfire-step.png` and `w33-phone-01-campfire-step.png`. Link form: `https://github.com/mariusznazar/screenshots/blob/14bf3b9b105705aa32bfc402df7e9113679f7985/loop2/samouczek/w33-desktop-01-campfire-step.png?raw=true` (replace the name for the phone). The record keeps no image.

What I did not check: the pick of „Zasil”; the step after the hint stood at the band (the order of the two places) in the browser — the tracker's test covers it; the phone's „Rozumiem” and the persistence of the count after a reload; the mockup side by side; 1100 px; Firefox/Edge; the editing of a rule group (no action row there).

Observations (not corrected):
1. On both layouts the frame stands under its lit row and covers the upper part of the open pick of the action (the cells „Zapal — ognisko” and „Zasil” are partly under it) until „Rozumiem” is pressed or the pick is changed. Same shape as slices 31 and 32, observations about the frame covering what lies below.
2. In the walk the first map run of the composed game started paused („Minuta 0 (pauza)”) although the first run's hints were counted as shown; not examined (outside the slice).

## Choices (way rejected, cost if wrong)
- The mark is on a plain `div` that wraps `ActionRow` (it lives in `rule-pick.tsx`, outside *Change*), so only the row is lit and not the open pick. Rejected: the mark on `.rule-panel-field`, which would light the row together with the whole open pick. Cost if wrong: one attribute to move, no CSS rule depends on the wrapper (`.rule-panel-action` rules are class rules, none child-combinator of `.rule-panel-field`).
- A pick of the action is told whenever a cell is chosen in the pick of the action, including a cell of the action the rule holds (which commits nothing). Rejected: telling only a changed action — a player who picks the held campfire action did look at the campfire and gets the step; cost if wrong: one condition on `next !== null` in `choose`.
- The tracker reaches the editing as `ProgramPanelControls.hints` (optional), not through a React context or an event on the page. Rejected: a custom DOM event that the layer would listen to (a second way beside `report`); cost if wrong: move the field.

## Reaches beyond the handoff
- `src/browser/view/program-panel.tsx` and `src/browser/view/program-panel-acts.ts` edited (not in *Change*): the tracker was reachable from no place that builds the editing; `RulePanelView` is created inside `ProgramPanelView`, which gets its options from `ProgramPanelControls`, which `createProgramPanelActs` builds from the store. Small plumbing, about 15 lines in all; I treated it as a small mismatch of the plan, not a structural one. `game-view.ts` needed no change (it passes the whole store, which has `hints`).
- Read beyond the handoff: `foundations/decisions.md` line 14590 (D-482 third paragraph, for the quotation); `src/browser/view/rule-pick.tsx` (`ActionRow`, `PickGrid`, `GroupPills`), `src/browser/view/program-panel.tsx`, `program-panel-acts.ts`, `tutorial-layer.tsx` (marks), `tests/view/tutorial-copy-amber.test.mjs`, `tutorial-tracker.test.mjs`, `tests/sim/understanding-fixture.mjs`, `.the-way/task-cycle/change/slice.md`, `walkthrough.md`, `ui_check.md`, `.claude/skills/loop2-play/compose-state.mjs`.

## Working copies
- `.runs/executor-33/` (compose and send scripts, the state, the screenshots, the clone of the screenshots repository, the log of `npm run local`): removed. `.playwright-cli/` emptied. The local start stopped (`npm run local:stop`, "Local starts stopped: 1"); the Playwright CLI sessions closed. Nothing stands outside the worktree except the pushed screenshots.

## Other places that state what changed
- Searched (all tracked files outside `.the-way`, whitespace-tolerant): `ProgramPanelControls`, `createProgramPanelActs`, `ruleActionPick`, `secondPlace`. Found: `run-entry.ts`, `programs-entry.ts`, `game-view.ts` (create the panel or the acts; none states that the editing tells the tracker nothing), the sources I changed, the tracker, the data and their tests. Nothing else states what changed. The header comments of `rule-panel.tsx` (module comment) and `program-panel.tsx` were left as they stood except the new documented prop and field; the module comment of `rule-panel.tsx` does not yet say the editing tells the tracker its picks (the new hook and prop carry their own doc comments) — not changed.
- Code taken over: none. The test harness repeats about 90 lines of `tests/view/tutorial-copy-amber.test.mjs` (store, run screen, layer, `doing`, `onScreen`), as slices 31 and 32 named; here the panel is built with the real `createProgramPanelActs`. Not merged: a shared helper file lies outside my *Change*.

## Unread material
- `guidelines/styleguide-browser-view.md` (1747 lines), `guidelines/coding.md`, `guidelines/coding-browser-module.md`: not read; I followed neighbouring files, and the checks of the foundation, the size and the colour tokens passed. A rule there may still apply.
- `guidelines/testing.md`, `src/browser/AGENTS.md`: read whole.
- `.claude/skills/loop2-play/SKILL.md`: lines 1–300 and 396–545 read; 300–396 (console, chronicle) not.
- `task-frozen.md`: lines 40–80 read (item 8 and the table); the rest not. *Foundation entries, row 1*: no file named; I read D-482's relevant paragraph (line 14590 of `foundations/decisions.md`) and not the entry whole.
- `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md`, `ui_check.md`: read whole.

## Searches not found or unclear
- "Foundation entries, row 1" under *Read* names no file or identifier; unclear which entry is meant (I took D-482, which the tracker's test quotes for this step).
