Executor of slice 32 (the later steps at the unsaved changes and at an amber bar) — report

**Status:** done with concerns (concerns: one file outside the slice's *Change* edited, three observations below; none blocks the slice).

## Commits
- `708e7346` feat: the program marks the line „Niezapisane zmiany.” with „Zapisz w programie” and the amber bar of a rule of the copy … (4 files).
  - `src/browser/view/program-head.tsx`: the copy's section carries `data-tutorial="unsavedBar"` while the copy has unsaved changes.
  - `src/browser/view/rule-row.tsx`: `ListParts.amber`, the hook `useAmberMark` (which rule carries the mark) and `data-tutorial="amberBar"` on that rule's row.
  - `src/browser/view/rule-list.tsx` (outside the *Change* list, see Reaches): one call of the hook and the field in the `parts`.
  - `tests/view/tutorial-copy-amber.test.mjs`: new, 7 cases.

## What it does
- The tracker, the moments (`amberRules`, which already leaves out the rule in `running`) and the layer (first shown element of the name) were in place from earlier slices. The slice supplies the two marks and the choice of the one amber row.
- `useAmberMark(state, program, folded, signs)`: candidates are the amber rules (`amberRules`) of groups that are not folded; the kept rule stays while it is among them; otherwise the highest candidate; null when none. The memory is a `useRef` of the list, so it lives while the list stays mounted (it does stay mounted under the editing, which only hides it; the choice survived the editing in the case).
- Hidden by the phone's other tab: the layer's `isShown` (display none) gives no step; the choice stays.

## Checks (command, exit code)
No full gate was run. Every `npm test -- <file>` takes one file.
- `npm test -- tests/view/tutorial-copy-amber.test.mjs`: first run, before the code, exit 1, 6 of 6 then-existing cases failing at assertions for the missing marks (`the bar is marked once: expected 1, got 0`, `expected [12], got []`, `expected [{"heading":"Podpowiedź","title":"Niezapisane zmiany"}], got []`); the seventh case (rule in `running`) was added after. After the code, exit 0, 7 pass. Mutation seen: the kept-rule test fails when the hook always takes the highest candidate (`if (true)`), restored before the commit.
- exit 0: `tests/view/rule-plaques.test.mjs` (8), `tests/view/program-panel.test.mjs` (62), `tests/view/screen-focus.test.mjs` (2), `tests/view/account-screen.test.mjs` (135), `tests/invariants/test_browser_view_token_values.py`, `tests/quality/test_function_and_file_size.py`.
- exit 0, one by one, all files of `tests/view/` starting `rule-`, `run-screen`, `program-` and `tutorial-first-run-steps`, `tutorial-band-chill` (program-editor 61, program-list 27, rule-drag 55, rule-editing-place 11, rule-editing 19, rule-editor 51, rule-legend 6, rule-panel-descriptions 4, rule-pick-view 17, rule-picks 9, rule-plaques-look 7, rule-signs 8, run-screen-phone-acts 9, run-screen-phone-look 9, run-screen-phone 11, run-screen-state 18, run-screen 25, tutorial-band-chill 8, tutorial-first-run-steps 5). `rule-reading.mjs` is a helper, not a test (exit 2 when named).
- `npx eslint` and `npx prettier --check` on the four changed files: clean.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1 with exactly the two allowed lines `guidelines/styleguide-browser-view.md:1498` and `:1524` (D-517). The `// decision:` lines of my test (D-482 ×1, D-527 ×3, D-525 ×2) add no error.
- Failing tests on the base: none that failed after the change.
- Not run: the full gate; `check_instructions.py` (not named by the slice).

## Own-work check
Requirement most likely not met: D-527 „stays at it while that bar is amber; … moves to the highest other amber bar on the screen” and D-525 hidden rows give no step. Checks (jsdom, real store, tracker, layer, screen): a higher bar turning amber later does not take the step; the step moves 12 → 11 → 13 as bars stop; with none amber the step closes; a rule in a folded group gets no step and the step moves to an amber bar that is shown; with every amber bar folded no step, and the step comes back when the group is unfolded; under the editing no mark and no step; a rule whose action goes on while another wins (`running`) gets no step and the amber bar below it does. And the walk below.

## Walk of the running product (`walkthrough.md`, `ui_check.md`)
The change alters what the screen of a map run shows (two marks, so two steps now stand), so the walk applies. Where checked: Windows 11, Chromium through Playwright CLI 0.1.22, `npm run local` over HTTPS at a local address; desktop at 1280 × 720 with a mouse, phone at 360 × 740 with touch (`.playwright/cli.phone.config.json`, taps). Game states composed with the loop2-play way (one-off script, character „Ala”, all other hints counted as shown, a map run on Las; state 1: copy with unsaved changes and no amber rule; state 2: copy of two groups, rule 1.1 wins, rules 1.2 and 2.1 amber „jeszcze nieodkryte: Kopnij”), sent with `PUT /api/saved-game` to a made-up account at `example.test`. The loader refused a copy that was swapped without the counts; the script uses `withCopyProgram` of `programs.ts`.

| Case | By what | Verdict |
|---|---|---|
| Unsaved changes (state 1): step „Podpowiedź · Niezapisane zmiany” stands with „Rozumiem” alone, lit element the copy's section with the line and „Zapisz w programie” | DOM read + screenshot, both layouts | pass |
| Two amber rules (state 2): step „Pomarańczowy pasek” stands at the highest amber bar (rule 1.2), the other (2.1) unmarked | DOM read of marks + screenshot, both layouts | pass |
| Collapser of group 1 clicked / tapped: the step moves to the amber bar that is shown (2.1) | DOM read + screenshot, both layouts | pass |
| Phone: tab „Kronika” picked: no step, the row is not rendered visible; tab „Program” again: the step is back at 2.1 | taps + DOM read | pass |
| The frame covers neither its lit element, nor the header, nor the menu bar and the row of warnings; no side scroll | `getBoundingClientRect` overlaps at every step (0 px² each), `scrollWidth > clientWidth` false | pass, both layouts |

Screenshots (made-up account only, no address visible), commit `70a443eb2f8f1a25499e683aeff6de83ef4af29d` of `github.com/mariusznazar/screenshots`, branch `loop2/samouczek`, directory `loop2/samouczek/`, files `w32-<desktop|phone>-<name>.png`: `desktop-01-unsaved`, `desktop-02-amber`, `desktop-03-amber-moved`, `phone-01-unsaved`, `phone-02-amber`, `phone-03-amber-moved`. Link form: `https://github.com/mariusznazar/screenshots/blob/70a443eb2f8f1a25499e683aeff6de83ef4af29d/loop2/samouczek/w32-desktop-01-unsaved.png?raw=true` (replace the name). The record keeps no image.

What I did not check: the mockup side by side as images; 1100 px; Firefox/Edge; the step at a fast pace; a rule that turns amber in a minute that passes in the browser (the moving of the step as bars stop is checked in jsdom, with edits of the copy through the store, and in the browser through the fold); the choice lost across a leave of the screen; the group's mark (a group has none by the task).

Observations (not corrected):
1. On both layouts the frame of the step stands under its lit element and covers parts of the list below it, such as the header of the next group or the sentence under the copy's section; it never lies on the lit element, the header, the menu bar or the row of warnings (measured). Same shape as slice 31's observation 3.
2. On the phone the header with „Wznów” scrolls out of the window while a step stands low in the page (the shared step scrolls its element toward the middle), as slice 31 observed.

## Choices (way rejected, cost if wrong)
- The mark of the changed copy is on the copy's section (`.copy-section`: heading, line, save buttons), since the line and the buttons stand in two sibling elements. Rejected: a wrapper element (the panel's structure is asserted by other tests). Cost if wrong: one attribute to move.
- Memory of the followed amber bar is a `useRef` in the list through a hook defined in `rule-row.tsx` and called from `rule-list.tsx`. Rejected: a module-level store (global state across stores and tests); the tracker (outside the *Change*). Cost if wrong: if the list is unmounted the choice resets to the highest on return.
- A followed bar that becomes hidden (folded group) hands its place at once to the highest amber bar that is shown, as D-527's *Rejected* asks that no amber bar on the screen be left without a step; it does not return to the first when unfolded. Rejected: no step while the followed bar is hidden.
- Amber test rules use an action the character has not discovered (`kick`), whose bar is amber whatever its condition (D-308); to stop a bar being amber the cases change the action to „Eksploruj”.

## Reaches beyond the handoff
- `src/browser/view/rule-list.tsx` edited (not in *Change*): the hook must be called from the one component that holds all rows (`RuleListView`) and put in `ListParts`; two lines plus the import. Small adaptation, not structural.
- Read: `foundations/decisions.md` D-525 and D-527 whole (they hold the sentences quoted), `src/browser/view/tutorial-moments.ts` (`amberRules`), `tutorial-layer.tsx` (marks), `rule-list.tsx`, `program-panel.tsx` (parts), `sim/program.ts` (`judgeProgram`), `sim/programs.ts` (`withCopyProgram`, `copyHasUnsavedChanges`), `tests/view/tutorial-band-chill.test.mjs`, `tutorial-first-run-steps.test.mjs`.

## Other places that state what changed
- Searched (all tracked files): `unsavedBar`, `amberBar`, `ListParts`, `plaques:`. Found: the data (`hints.ts`), the tracker and its tests, `tests/sim/hints.test.mjs`, and the sources I changed; none states that the program or the rows carry no mark. `ListParts` is built in one place (`rule-list.tsx`), which I changed.
- Code taken over: the test harness (store, run screen, layer, `doing`, `refused`, `PANEL_CONTROLS`, `onScreen`) repeats about 90 lines of `tests/view/tutorial-band-chill.test.mjs` and `tutorial-first-run-steps.test.mjs`, as slice 31 named; here `onScreen` adds `edit` and drops the phone option. Not merged: a shared helper file lies outside my *Change*. A helper such as `tests/view/run-screen-tutorial.mjs` would hold the repeats.

## Unread material
- `guidelines/styleguide-browser-view.md`, `guidelines/testing.md`, `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md`: not read whole by me in this slice (I followed the neighbouring tests and sources, and the checks of the foundation, the size and the colour tokens passed). A rule there may still apply.
- `.claude/skills/loop2-play/SKILL.md`: lines 1–290 and 400–545 read; 290–400 not.
- `task-frozen.md`: lines 40–80 read (item 8 and the table); the rest not. The foundation rows 30, 32, 46 of *Read*: no file is named for the rows; I took D-525 and D-527 (read whole) and the rows 6, 8, 23 copied in the handoff.

## Searches not found or unclear
- "Foundation entries, rows 30, 32, 46" under *Read* names no file; unclear which entries are meant (I read D-525, D-527).

## Working copies
- `.runs/executor-32/` (compose, send and measure scripts, the clone of the screenshots repository, the log of `npm run local`): removed. `.playwright-cli/` of the worktree emptied. The local game start stopped (`npm run local:stop`, "Local starts stopped: 1"). The Playwright CLI session closed. Nothing stands outside the worktree except the pushed screenshots.
