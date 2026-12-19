Executor of slice 38 — report

**Status:** done with concerns (concerns: two files and `game-view.ts` outside the slice's *Change* had to change; the test was written after the code; a latent timing point of the layer, see Problems)

## Commits
- `4db6efd3` feat: the animation of the pick plays by itself as a hint of the tutorial ... (5 files)

## Files changed
- `src/browser/view/tutorial-layer.tsx` (+47 −3): option `pick` (`Pick<RunScreenState, "playPick" | "stopPick">`); `playHeld()` plays the animation from the top and sets the pause on a map run that goes on and is not paused; „Pokaż jeszcze raz” (`showAgain`) calls it; „Rozumiem” of a hint whose def kind is `animation` calls `stopPick()` before the tracker closes the step; an effect keyed by the drawing's key plays the animation each time its step comes to stand (first time, and again when the list comes back), started in a microtask because the play redraws the screens and React refuses `flushSync` while the layer commits.
- `src/browser/view/run-screen-state.ts`: **not changed** — slice 37's `playPick()`, `stopPick()` and `snapshot().pick` were all the layer needed.
- `tests/view/pick-animation-hint.test.mjs` (new, 6 cases).
- Outside the slice's *Change* (needed, small): `src/browser/view/rule-list.tsx` (+12: prop `copyOfRun`, which puts `data-tutorial="programList"` on the `.rule-list` root), `src/browser/view/program-panel.tsx` (+1: `copyOfRun={mode === "run" && copyShown}`), `src/browser/view/game-view.ts` (+1: `pick: screenState` into `createTutorialLayer`).

## What was made (behaviour)
- The element `programList` of the data had no mark anywhere on the page (grep of `data-tutorial` shows none); now the list of the copy of a map run carries it, so the tracker's existing rule (an `animation` hint stands only while its element is shown, D-525) does the waiting: under the editing of a rule (the list is replaced), on a phone tab that is not picked, or on another screen no step stands and nothing counts.
- When the step stands the animation plays from the top, the running map run goes into the pause of „Pauza” (a paused one stays paused, an ended one gets no pause); „Pokaż jeszcze raz” starts it anew from the top with the pause kept; „Rozumiem” takes the marks off, closes the step, counts the hint, and the map run stays paused until „Wznów”; „Wznów” of the header ends the play and resumes, the step stays until „Rozumiem” and the animation does not play again by itself (the effect is keyed by the step, not by the play).

## Checks (command, exit code)
- `npm test -- tests/view/pick-animation-hint.test.mjs` exit 0 (6 pass). First runs failed for two reasons that were mine, not the requirement: the step never stood in the test (the game's element is appended to the page after it is built, and the layer scans only on a change of the element; the case now makes the first change after placing it, as the clock's first drawing does in the running game) and `flushSync` was called from the effect (fixed with the microtask). Mutations seen failing, each restored: without the call that plays in the effect exit 1 (6 of 6 failed); without `stopPick()` at „Rozumiem” exit 1 (1 failed: the „Rozumiem” case); without the pause in `playHeld` exit 1 (6 of 6 failed).
- `npm test -- tests/view/pick-animation-button.test.mjs` exit 0; `npm test -- tests/view/run-screen-state.test.mjs` exit 0.
- One by one, each exit 0: `screen-focus`, `account-screen`, `chronicle-game`, `condition-lines`, `descriptions-game`, `end-question`, `end-window-game`, `item-verb-panel`, `pick-animation`, `previous-save`, `program-panel`, `rule-drag`, `rule-editing-place`, `rule-editing`, `rule-editor`, `rule-legend`, `rule-panel-descriptions`, `rule-pick-view`, `rule-plaques`, `rule-signs`, `run-screen-phone-acts`, `run-screen-phone`, `run-screen`, `tutorial-band-chill`, `tutorial-bracket`, `tutorial-campfire-editing`, `tutorial-character`, `tutorial-copy-amber`, `tutorial-first-run-steps`, `tutorial-first-run`, `tutorial-headquarters`, `tutorial-layer`, `tutorial-map-page`, `tutorial-maps-catalogue`, `tutorial-skills-window` (all under `tests/view/`; every file that builds the layer, the game view, the program panel or the list). No fixture needed to change: the files that build the layer by hand pass no `pick` and none had the animation standing.
- `npm test -- tests/invariants/test_browser_view_token_values.py` exit 0; `npm test -- tests/quality/test_function_and_file_size.py` exit 0.
- `npm run typecheck` exit 0; `npx eslint` on the five changed files exit 0; `npx prettier --check` first exit 1 on the new test (formatted with `--write`), then clean.
- `python -B .the-way/elements/common/foundation_check.py` exit 1: exactly the two lines of `guidelines/styleguide-browser-view.md` (1498, 1524) that name D-517 (slice 39's); nothing from my `// decision:` lines (D-518 twice, D-518 second paragraph, D-525).
- No failing test needed a measure on the base. No full gate run; `check_instructions.py` not run (not in the slice's checks).

## Own-work check
Requirement most likely missed: D-525 — the first play must not be lost nor counted while the list is hidden, and must start with the pause when the list returns. Checks: the case of the editing in place of the list (no step, `pickAnimation` not in `hints.shown`, then „Gotowe” brings step, marks and pause back) and the case of a game at the screen Postać that goes to the run screen (nothing counted, the map run goes on, then step, marks and pause); in the real browser the phone tab „Kronika” took the step away with the map run going on, and the tab „Program” brought it back with the map run paused (minute 8 „(pauza)”).

## Walk (`walkthrough.md`, `ui_check.md`)
Judged: the slice alters what a player sees (a hint step with marks on the list and a pause). Checked in the running game (`npm run local`, https, Chromium by Playwright CLI 0.1.22, Windows 11; computer layout 1280 × 720 with a mouse, phone layout 360 × 740 with touch via `.playwright/cli.phone.config.json` and `tap`); game state composed with `PUT /api/saved-game` (Ala, one group, two rules, every hint counted as shown but `pickAnimation`; the account `walker38@example.test`, made up).

| Case | By what | Verdict |
|---|---|---|
| 1. First map run entered: step „Podpowiedź · Jak Ala wybiera regułę” with „Pokaż jeszcze raz” and „Rozumiem” stands at the list, marks „grupa spełniona”, „✗ nie pasuje”, „✓ wygrywa”, clock „Minuta 0 (pauza)” | browser 1280, probe script of marks/steps, screenshot | right |
| 2. „Pokaż jeszcze raz” starts the play again, pause stays | browser, probe | right (marks 3, lights 3, still paused) |
| 3. „Wznów” of the header: marks off, clock runs, step stays, nothing plays by itself | browser | right |
| 4. „Pokaż jeszcze raz” on a running map run: marks, pause set (clock „(pauza)”) | browser | right (marks came out as „✗ nie może ruszyć” for rule 1.2 at minute 110: the state had changed under the running map run — the pick reads the state at the click) |
| 5. „Rozumiem”: step closed, marks off, map run stays paused; „Wznów” resumes; after a reload the step does not come back (counted and saved) | browser | right |
| 6. Editing of a rule in place of the list: step gone, nothing counted; „Gotowe”: step, marks and pause back | browser | right |
| 7. Phone layout: step above the list, buttons ≥ 48 px, no side scroll with the step and the marks standing | browser 360 with touch, measurement script of the skill, screenshot | right; the measurement lists only the 348 > 344 room and the two „Zwiń grupę” 40 × 40 that slice 37 named as of the base |
| 8. Phone tab „Kronika”: step gone, map run goes on; tab „Program”: step and marks back, map run paused | browser 360 with touch (`tap`) | right |
| 9. Reduced motion, keyboard focus on the step's buttons after the start, a real phone browser, screen reader | not checked: no case in the slice's goal; reduced motion is slice 36's and the step's focus is the shared control's | unchecked |
| 10. Side observation | — | The first display of the step in the real game came at once with no nudge, so the scan-before-placement point in Problems did not show in the browser. Playwright's `click` on the step's buttons failed „element is outside of the viewport” while the page was at scroll 0 with the list lit (the step stands below the list at 696 px of a 720 px window and the page scrolls to it; scrolling by hand then clicking worked): a tool limitation, the step scrolls with the page. |

Screenshots (in `github.com/mariusznazar/screenshots`, branch `loop2/samouczek`, commit `b4d021e4953e7b6d878c6be36591fa41f162d482`; only the made-up account, no address shown):
- computer layout, the step at the list with the marks, the scene grey: `![computer layout: the step Jak Ala wybiera regułę under the program with the marks of the pick on its rows](https://github.com/mariusznazar/screenshots/blob/b4d021e4953e7b6d878c6be36591fa41f162d482/loop2/samouczek/slice38-desktop-step.png?raw=true)`
- phone layout, the step above the program list: `![phone layout: the step Jak Ala wybiera regułę above the program list](https://github.com/mariusznazar/screenshots/blob/b4d021e4953e7b6d878c6be36591fa41f162d482/loop2/samouczek/slice38-phone-step.png?raw=true)`

## Differences from the mockup (`samouczek.html` lines 212-214, 269-285, 342-343, 353-355, 366-370)
1. The mockup lights the whole card `#prog` for the step; here the element is the list of rules (`programList`), so the step stands beside the list and the header of the program (select, buttons) is not lit. Cause: the data name the element `programList` (D-525 speaks of „the list of the program”).
2. The mockup's `moment('scan')` sets `paused = true` and runs the scan once in a „later” phase only; here the play and the pause come at each standing of the step, also after the list returns (D-525), and in the first map run too when the copy holds two rules.
3. The mockup's „Rozumiem” (`stopScan`, moment null) leaves its pause as it is; here the same (pause stays until „Wznów”). The mockup has no „Wznów” that ends the play; here it does (slice 37, D-518).
4. The mockup's „Pokaż jeszcze raz” (`runScan`, which starts with `stopScan`) is the same as here (new play from the top, pause kept).

## Other places that state what changed
- Searched `createTutorialLayer|TutorialLayerOptions` over tracked files: the code that builds the layer is `game-view.ts` (changed) and 12 tests under `tests/view/` that build it by hand and pass no `pick`; not changed, since none of them has the animation standing (all pass); a future test that stands it there must pass `pick`.
- Searched `programList` over tracked non-code files and tests: no guideline or prose names the mark; `guidelines/styleguide-browser-view.md` (rule „Hints of the tutorial” and the rule of the screen of a map run, outside my *Change*, read in part) names no element of a step; nothing to change. The header comment of `rule-list.tsx` does not list the new prop (its doc stands at the prop); not changed.
- Repeats: `playHeld()` in `tutorial-layer.tsx` repeats the five lines of `playPick()` in `run-entry.ts` (play, then pause a map run that goes on and is not paused); outside my *Change* (`run-entry.ts`), so named, not merged: the entry calls the state of the screen and `store.act` the same way, and a shared function would have to live in a third file both import (a function over `Pick<StateStore,"get"|"act">` and `Pick<RunScreenState,"playPick">`). Not drifted: both use the same three conditions.

## Reach beyond the handoff
- Changed `rule-list.tsx`, `program-panel.tsx`, `game-view.ts` (outside the *Change*): the mark `programList` had no carrier on the page and the layer had no way to the play; both are needed by the goal.
- Read `foundations/decisions.md` D-518, D-525 whole; `tests/view/tutorial-copy-amber.test.mjs` 1-420 and `tests/view/pick-animation-button.test.mjs` 1-370 (patterns), `src/browser/view/tutorial-tracker.ts`, `tutorial-moments.ts`, `rule-list.tsx` head, `program-panel.tsx` parts, `game-view.ts` 195-330, `.runs/task-cycles/samouczek/reports/executor-37-report.md`.

## Choices (rejected way, cost if wrong)
1. The first play is started by an effect of the layer keyed by the step's key (`animationKey`), in a microtask; rejected: the tracker starting it (it draws nothing and calls no screen), and the state of the screen starting it by itself (it knows nothing of hints). Cost if wrong: one effect.
2. The mark sits on the list of the copy of a map run only (`copyOfRun`), not on a saved program shown in the same panel; rejected: marking any list (the marks of the pick lie on the copy's rows alone). Cost: one prop.
3. „Wznów” of the header leaves the step standing (the task says only that it ends the play); rejected: closing the step at „Wznów”, which would count a hint the player has not pressed. Cost: if the step should close, a line in the tracker.
4. `run-screen-state.ts` not changed although it is in the *Change*: the API of slice 37 was enough.

## Problems as observed
- The layer reports marks only when its observed element changes; a game element appended to the page after it was built (as the page and the tests do) shows its marks to the tracker only at the next change inside it. In the running game the step stood at once (the clock's first drawing or the like changes it); in my test the case makes that first change itself. Cause not verified beyond the test, marked as a guess for the running game. Not mine to correct (slice 3x of the layer); named.
- The pick at „Pokaż jeszcze raz” on a running map run reads the state of that minute, so its marks may differ from the first play's (case 4).

## Unread material
- `guidelines/styleguide-browser-view.md`: read in part (rules „Hints of the tutorial”, „A change is checked in both layouts”, the rule of the screen of a map run; headings and grep of the rest); 1747 lines not read whole.
- `.claude/skills/loop2-play/SKILL.md`: read 1-285 and 400-540; not 286-399 (console, chronicle).
- `.runs/task-cycles/samouczek/task-frozen.md`: read lines 55-70 and 90-96 (item 9 and the settlements around it).
- Foundation rows 2 and 30: not in the handoff text; D-518 and D-525 read whole.
- `guidelines/testing.md`, `coding.md`, `coding-browser-module.md`, `src/browser/AGENTS.md`: read whole.

## Searches not found or unclear
- The mark carrier of `programList`: searched `data-tutorial` and `TUTORIAL_MARKS` over `src`; none for the name, so it was added (above).

## Defects left uncorrected
none beyond the two `D-517` lines of the foundation check (slice 39) and what slice 37 named (the 348 > 344 room and „Zwiń grupę” 40 × 40, of the base).

## Working copies
`.runs/executor-38/` (state compose script, sender, probe and measurement scripts, screenshots, the clone `screenshots/` of the screenshots repository, logs) stood in the worktree and was removed; the game started by `npm run local` was stopped (`npm run local:stop`, one start stopped) and the browser session closed. The Playwright CLI's own files (`.playwright-cli/`, ignored by git) remain.
